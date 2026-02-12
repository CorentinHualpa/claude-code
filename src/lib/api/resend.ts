import { Resend } from "resend";

let resendClient: Resend | null = null;

function getResend(): Resend {
  if (!resendClient) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY is not configured");
    }
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

interface SendAlertEmailParams {
  to: string;
  subject: string;
  coinName: string;
  coinSymbol: string;
  alertType: string;
  currentValue: number;
  threshold: number;
  dashboardUrl: string;
}

export async function sendAlertEmail(params: SendAlertEmailParams) {
  const resend = getResend();
  const fromEmail = process.env.ALERT_FROM_EMAIL || "alerts@resend.dev";

  const html = buildAlertEmailHtml(params);

  const result = await resend.emails.send({
    from: `Crypto Dashboard <${fromEmail}>`,
    to: params.to,
    subject: params.subject,
    html,
  });

  return result;
}

function buildAlertEmailHtml(params: SendAlertEmailParams): string {
  const isPositive = params.currentValue >= params.threshold;
  const accentColor = isPositive ? "#00ff88" : "#ff3366";

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#0a0a0f;font-family:'Courier New',monospace;">
  <div style="max-width:600px;margin:0 auto;padding:40px 20px;">
    <div style="background-color:#12121a;border:1px solid ${accentColor}33;border-radius:12px;padding:32px;box-shadow:0 0 30px ${accentColor}22;">

      <div style="text-align:center;margin-bottom:24px;">
        <span style="color:${accentColor};font-size:24px;font-weight:bold;text-shadow:0 0 10px ${accentColor}88;">
          CRYPTO ALERT
        </span>
      </div>

      <div style="background-color:#1a1a2e;border-radius:8px;padding:20px;margin-bottom:20px;">
        <div style="color:#6a6a8a;font-size:12px;text-transform:uppercase;margin-bottom:8px;">
          ${params.alertType}
        </div>
        <div style="color:#e0e0e8;font-size:20px;font-weight:bold;margin-bottom:4px;">
          ${params.coinName} (${params.coinSymbol.toUpperCase()})
        </div>
      </div>

      <div style="display:flex;gap:16px;margin-bottom:20px;">
        <div style="flex:1;background-color:#1a1a2e;border-radius:8px;padding:16px;text-align:center;">
          <div style="color:#6a6a8a;font-size:11px;margin-bottom:4px;">CURRENT</div>
          <div style="color:${accentColor};font-size:18px;font-weight:bold;">
            ${params.currentValue.toLocaleString()}
          </div>
        </div>
        <div style="flex:1;background-color:#1a1a2e;border-radius:8px;padding:16px;text-align:center;">
          <div style="color:#6a6a8a;font-size:11px;margin-bottom:4px;">THRESHOLD</div>
          <div style="color:#e0e0e8;font-size:18px;font-weight:bold;">
            ${params.threshold.toLocaleString()}
          </div>
        </div>
      </div>

      <div style="text-align:center;margin-top:24px;">
        <a href="${params.dashboardUrl}" style="display:inline-block;background-color:${accentColor}15;color:${accentColor};border:1px solid ${accentColor}44;border-radius:8px;padding:12px 32px;text-decoration:none;font-weight:bold;">
          Open Dashboard
        </a>
      </div>

      <div style="text-align:center;margin-top:24px;color:#6a6a8a;font-size:11px;">
        Sent by Crypto News Dashboard at ${new Date().toUTCString()}
      </div>
    </div>
  </div>
</body>
</html>`;
}
