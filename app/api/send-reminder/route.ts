import { NextRequest, NextResponse } from 'next/server';
import { sendWarrantyExpiryEmail } from '@/lib/resend';
import { Warranty } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { userEmail, warranty } = body as {
      userEmail: string;
      warranty: Warranty;
    };

    if (!userEmail || !warranty) {
      return NextResponse.json(
        { error: 'User email and warranty are required.' },
        { status: 400 }
      );
    }

    const expiryDate = new Date(warranty.expiry_date);
    const now = new Date();

    const daysRemaining = Math.max(
      0,
      Math.ceil(
        (expiryDate.getTime() - now.getTime()) /
          (1000 * 60 * 60 * 24)
      )
    );

    const result = await sendWarrantyExpiryEmail({
      userEmail,
      warranty,
      daysRemaining,
    });

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error || 'Failed to send email.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error('Send Reminder API Error:', error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to dispatch email reminder.',
      },
      { status: 500 }
    );
  }
}