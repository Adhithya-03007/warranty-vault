import { NextRequest, NextResponse } from 'next/server';
import { parseReceiptWithGroqVision } from '@/lib/groq';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imageBase64, groqApiKey } = body;

    if (!imageBase64) {
      return NextResponse.json(
        { error: 'Image base64 data or URL is required for AI scanning.' },
        { status: 400 }
      );
    }

    const result = await parseReceiptWithGroqVision(imageBase64, groqApiKey);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    console.error('Scan Receipt Route Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to scan receipt image.' },
      { status: 500 }
    );
  }
}
