import { Resend } from 'resend';
import { Warranty } from './types';

export async function sendWarrantyExpiryEmail({
  userEmail,
  warranty,
  daysRemaining,
  apiKeyOverride,
}: {
  userEmail: string;
  warranty: Warranty;
  daysRemaining: number;
  apiKeyOverride?: string;
}) {
  const apiKey = apiKeyOverride || process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.warn('Resend API key missing. Simulating email send locally.');
    return {
      success: true,
      simulated: true,
      message: `[Simulated Resend Alert] Expiry notification for "${warranty.title}" sent to ${userEmail}.`,
    };
  }

  const resend = new Resend(apiKey);
  const fromEmail = process.env.NEXT_PUBLIC_FROM_EMAIL || 'onboarding@resend.dev';

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #090d16; color: #e2e8f0; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: #131b2e; border: 1px solid #1e293b; border-radius: 12px; padding: 32px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
          .badge { display: inline-block; background: #ef4444; color: #ffffff; padding: 6px 14px; border-radius: 20px; font-weight: bold; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; }
          h1 { color: #f8fafc; font-size: 24px; margin-top: 16px; margin-bottom: 8px; }
          p { color: #94a3b8; line-height: 1.6; font-size: 15px; }
          .card { background: #0b1220; border: 1px solid #1e293b; border-radius: 8px; padding: 20px; margin: 20px 0; }
          .row { display: flex; justify-content: space-between; border-bottom: 1px solid #1e293b; padding: 10px 0; }
          .row:last-child { border-bottom: none; }
          .label { color: #64748b; font-size: 14px; }
          .value { color: #f1f5f9; font-weight: 600; font-size: 14px; }
          .btn { display: inline-block; background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: 600; text-align: center; margin-top: 20px; }
          .footer { text-align: center; font-size: 12px; color: #475569; margin-top: 32px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="badge">⏰ Warranty Expiring Soon</div>
          <h1>Action Required for your ${warranty.title}</h1>
          <p>Hi there! This is an automated reminder from <strong>WarrantyVault</strong>. Your product warranty is expiring in <strong>${daysRemaining} days</strong> (on ${warranty.expiry_date}).</p>
          
          <div class="card">
            <div class="row">
              <span class="label">Product Name</span>
              <span class="value">${warranty.title}</span>
            </div>
            <div class="row">
              <span class="label">Brand / Manufacturer</span>
              <span class="value">${warranty.brand || 'N/A'}</span>
            </div>
            <div class="row">
              <span class="label">Retailer</span>
              <span class="value">${warranty.retailer || 'N/A'}</span>
            </div>
            <div class="row">
              <span class="label">Serial Number</span>
              <span class="value">${warranty.serial_number || 'None'}</span>
            </div>
            <div class="row">
              <span class="label">Original Price</span>
              <span class="value">$${Number(warranty.price).toFixed(2)}</span>
            </div>
            <div class="row">
              <span class="label">Expiration Date</span>
              <span class="value" style="color: #ef4444;">${warranty.expiry_date}</span>
            </div>
          </div>

          <p>Need to file a claim or extend your coverage? Inspect your digital receipt and original purchase record in your WarrantyVault dashboard.</p>
          
          <div style="text-align: center;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/warranties" class="btn">View Warranty Details</a>
          </div>

          <div class="footer">
            Sent securely via WarrantyVault AI Expiry Protection &bull; Next-Gen Warranty Management
          </div>
        </div>
      </body>
    </html>
  `;

  try {
    const data = await resend.emails.send({
      from: `WarrantyVault <${fromEmail}>`,
      to: [userEmail],
      subject: `⚠️ Alert: Warranty for ${warranty.title} expires in ${daysRemaining} days!`,
      html: htmlContent,
    });

    return { success: true, simulated: false, data };
  } catch (error) {
    console.error('Resend Email Error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send email',
    };
  }
}
