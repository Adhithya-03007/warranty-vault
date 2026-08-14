import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { sendWarrantyExpiryEmail } from '@/lib/resend';
import { Warranty } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    // Protect the endpoint from random public requests.
    const authHeader = request.headers.get('authorization');

    if (
      process.env.CRON_SECRET &&
      authHeader !== `Bearer ${process.env.CRON_SECRET}`
    ) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      return NextResponse.json(
        { error: 'Supabase server credentials are missing.' },
        { status: 500 }
      );
    }

    // Server-only Supabase client.
    const supabase = createClient(
      supabaseUrl,
      serviceRoleKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const today = new Date();
    const todayString = today.toISOString().split('T')[0];

    // Get warranties that haven't expired yet.
    const { data: warranties, error: warrantiesError } =
      await supabase
        .from('warranties')
        .select('*')
        .gte('expiry_date', todayString);

    if (warrantiesError) {
      throw warrantiesError;
    }

    let emailsSent = 0;
    let skipped = 0;

    for (const warranty of (warranties || []) as Warranty[]) {
      try {
        // Get the user's reminder settings.
        const { data: settings } = await supabase
          .from('user_settings')
          .select('email_notifications, reminder_days')
          .eq('user_id', warranty.user_id)
          .maybeSingle();

        const emailNotifications =
          settings?.email_notifications ?? true;

        const reminderDays =
          settings?.reminder_days ?? 30;

        // User has disabled email notifications.
        if (!emailNotifications) {
          skipped++;
          continue;
        }

        const expiryDate = new Date(
          `${warranty.expiry_date}T00:00:00Z`
        );

        const todayDate = new Date(
          `${todayString}T00:00:00Z`
        );

        const daysRemaining = Math.ceil(
          (expiryDate.getTime() - todayDate.getTime()) /
            (1000 * 60 * 60 * 24)
        );

        // Only send when the warranty reaches the
        // user's configured reminder window.
        if (daysRemaining !== reminderDays) {
          skipped++;
          continue;
        }

        // Prevent duplicate reminders.
        const { data: existingReminder } = await supabase
          .from('warranty_email_reminders')
          .select('id')
          .eq('warranty_id', warranty.id)
          .eq('reminder_days', reminderDays)
          .maybeSingle();

        if (existingReminder) {
          skipped++;
          continue;
        }

        // Get the user's email from Supabase Auth.
        const {
          data: userData,
          error: userError,
        } = await supabase.auth.admin.getUserById(
          warranty.user_id
        );

        if (userError || !userData.user?.email) {
          console.error(
            `No email found for user ${warranty.user_id}`
          );
          skipped++;
          continue;
        }

        const result = await sendWarrantyExpiryEmail({
          userEmail: userData.user.email,
          warranty,
          daysRemaining,
        });

        if (!result.success) {
          console.error(
            `Failed to send reminder for warranty ${warranty.id}:`,
            result.error
          );
          continue;
        }

        // Record successful reminder.
        const { error: logError } = await supabase
          .from('warranty_email_reminders')
          .insert({
            warranty_id: warranty.id,
            user_id: warranty.user_id,
            reminder_days: reminderDays,
          });

        if (logError) {
          console.error(
            'Failed to record reminder:',
            logError
          );
        } else {
          emailsSent++;
        }
      } catch (error) {
        console.error(
          `Error processing warranty ${warranty.id}:`,
          error
        );
      }
    }

    return NextResponse.json({
      success: true,
      emailsSent,
      skipped,
      checked: warranties?.length || 0,
      date: todayString,
    });
  } catch (error) {
    console.error('Warranty reminder cron error:', error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Warranty reminder job failed.',
      },
      { status: 500 }
    );
  }
}