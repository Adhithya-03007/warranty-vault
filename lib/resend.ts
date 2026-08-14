import { Resend } from 'resend';
import { Warranty } from './types';

interface SendWarrantyExpiryEmailParams {
  userEmail: string;
  warranty: Warranty;
  daysRemaining: number;
}

export async function sendWarrantyExpiryEmail({
  userEmail,
  warranty,
  daysRemaining,
}: SendWarrantyExpiryEmailParams) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error(
      'RESEND_API_KEY is not configured on the server.'
    );
  }

  const resend = new Resend(apiKey);

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';

  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    'https://warranty-vault-weld.vercel.app';

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <style>
    body {
      font-family: Arial, sans-serif;
      background: #090d16;
      color: #e2e8f0;
      margin: 0;
      padding: 24px;
    }

    .container {
      max-width: 600px;
      margin: auto;
      background: #131b2e;
      border: 1px solid #1e293b;
      border-radius: 16px;
      padding: 32px;
    }

    .badge {
      display: inline-block;
      background: #ef4444;
      color: white;
      padding: 7px 14px;
      border-radius: 20px;
      font-weight: bold;
      font-size: 12px;
    }

    h1 {
      color: #f8fafc;
      font-size: 24px;
      margin-top: 18px;
    }

    p {
      color: #94a3b8;
      line-height: 1.6;
      font-size: 15px;
    }

    .card {
      background: #0b1220;
      border: 1px solid #1e293b;
      border-radius: 10px;
      padding: 20px;
      margin: 24px 0;
    }

    .row {
      padding: 10px 0;
      border-bottom: 1px solid #1e293b;
    }

    .row:last-child {
      border-bottom: none;
    }

    .label {
      color: #64748b;
      font-size: 13px;
    }

    .value {
      color: #f1f5f9;
      font-weight: 600;
      font-size: 14px;
    }

    .button {
      display: inline-block;
      background: #06b6d4;
      color: white;
      text-decoration: none;
      padding: 13px 24px;
      border-radius: 8px;
      font-weight: 600;
      margin-top: 16px;
    }

    .footer {
      text-align: center;
      font-size: 12px;
      color: #475569;
      margin-top: 30px;
    }
  </style>
</head>

<body>
  <div class="container">

    <div class="badge">
      WARRANTY EXPIRING SOON
    </div>

    <h1>
      Warranty Expiry Reminder
    </h1>

    <p>
      Your warranty for
      <strong>${warranty.title}</strong>
      expires in
      <strong>${daysRemaining} days</strong>.
    </p>

    <div class="card">

      <div class="row">
        <div class="label">Product</div>
        <div class="value">${warranty.title}</div>
      </div>

      <div class="row">
        <div class="label">Brand</div>
        <div class="value">${warranty.brand || 'N/A'}</div>
      </div>

      <div class="row">
        <div class="label">Retailer</div>
        <div class="value">${warranty.retailer || 'N/A'}</div>
      </div>

      <div class="row">
        <div class="label">Serial Number</div>
        <div class="value">${warranty.serial_number || 'N/A'}</div>
      </div>

      <div class="row">
        <div class="label">Purchase Price</div>
        <div class="value">
          $${Number(warranty.price || 0).toFixed(2)}
        </div>
      </div>

      <div class="row">
        <div class="label">Expiry Date</div>
        <div class="value">
          ${warranty.expiry_date}
        </div>
      </div>

    </div>

    <p>
      Open your WarrantyVault dashboard to view the complete warranty
      record and receipt.
    </p>

    <div style="text-align:center;">
      <a
        href="${appUrl}/warranties"
        class="button"
      >
        View Warranty
      </a>
    </div>

    <div class="footer">
      WarrantyVault AI · Warranty Expiry Protection
    </div>

  </div>
</body>
</html>
`;

  const { data, error } = await resend.emails.send({
    from: `WarrantyVault <${fromEmail}>`,
    to: [userEmail],
    subject: `Warranty Alert: ${warranty.title} expires in ${daysRemaining} days`,
    html: htmlContent,
  });

  if (error) {
    console.error('Resend API Error:', error);

    return {
      success: false,
      error: error.message || 'Resend failed to send the email.',
    };
  }

  return {
    success: true,
    simulated: false,
    data,
  };
}