import { NextRequest, NextResponse } from 'next/server';
import { sendWarrantyExpiryEmail } from '@/lib/resend';
import { Warranty } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userEmail, warranty, resendApiKey } = body as {
      userEmail: string;
      warranty: Warranty;
      resendApiKey?: string;
    };

    if (!userEmail || !warranty) {
      return NextResponse.json(
        { error: 'User email and warranty object are required.' },
        { status: 400 }
      );
    }

    const expiryDate = new Date(warranty.expiry_date);
    const now = new Date();
    const daysRemaining = Math.max(
      0,
      Math.ceil((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    );

    const result = await sendWarrantyExpiryEmail({
      userEmail,
      warranty,
      daysRemaining,
      apiKeyOverride: resendApiKey,
    });

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error: any) {
    console.error('Send Reminder API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to dispatch email reminder.' },
      { status: 500 }
    );
  }
}
