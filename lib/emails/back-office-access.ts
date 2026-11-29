import { SITE_URL } from "@/lib/site-data";

export function createBackOfficeWelcomeEmail({
  name,
  email,
  temporaryPassword,
}: {
  name: string;
  email: string;
  temporaryPassword: string;
}) {
  const resetUrl = `${SITE_URL}/back-office/reset-password`;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePassword = escapeHtml(temporaryPassword);
  return {
    fromName: "Northstar Operations",
    subject: "Your Northstar back-office access",
    text: [
      `Hello ${name},`,
      "",
      "A Northstar back-office account has been created for you.",
      `Email: ${email}`,
      `Temporary password: ${temporaryPassword}`,
      "",
      "Sign in at:",
      `${SITE_URL}/back-office/login`,
      "",
      "You must reset this temporary password after signing in.",
      `Reset password: ${resetUrl}`,
      "",
      "Northstar Operations",
    ].join("\n"),
    html: `
      <!doctype html>
      <html lang="en"><body style="margin:0;padding:24px;background:#f3f5f8;font-family:Arial,sans-serif;color:#243247">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:auto;background:#fff">
          <tr><td style="padding:24px;background:#14243b;color:#fff"><strong style="color:#e3bd67;letter-spacing:2px">NORTHSTAR</strong><br><span style="font-size:12px;color:#d9e0ea">BACK-OFFICE ACCESS</span></td></tr>
          <tr><td style="padding:30px">
            <p style="color:#98752a;font-size:11px;font-weight:bold;letter-spacing:1.4px">ACCOUNT CREATED</p>
            <h1 style="color:#14243b;font-size:26px">Welcome, ${safeName}</h1>
            <p style="color:#435168;line-height:1.7">Your restricted Northstar back-office account is ready. Use the details below, then reset the temporary password immediately.</p>
            <p style="padding:16px;background:#f3f5f8;line-height:1.8"><strong>Email</strong><br>${safeEmail}<br><br><strong>Temporary password</strong><br><code>${safePassword}</code></p>
            <p><a href="${SITE_URL}/back-office/login" style="display:inline-block;padding:12px 18px;background:#c5a059;color:#0c132a;text-decoration:none;font-weight:bold">Sign in</a></p>
            <p style="color:#5a6678;font-size:13px;line-height:1.7">You must reset this temporary password after signing in. If you did not expect this account, contact your Northstar administrator.</p>
          </td></tr>
        </table>
      </body></html>
    `,
  };
}

export function createBackOfficePasswordResetEmail({
  name,
  token,
}: {
  name: string;
  token: string;
}) {
  const resetUrl = `${SITE_URL}/back-office/reset-password?token=${encodeURIComponent(token)}`;
  const safeName = escapeHtml(name);
  return {
    fromName: "Northstar Operations",
    subject: "Reset your Northstar back-office password",
    text: [
      `Hello ${name},`,
      "",
      "Use the link below to reset your Northstar back-office password. It expires in 30 minutes and can only be used once.",
      resetUrl,
      "",
      "If you did not request this, you can ignore this email.",
      "Northstar Operations",
    ].join("\n"),
    html: `
      <!doctype html>
      <html lang="en"><body style="margin:0;padding:24px;background:#f3f5f8;font-family:Arial,sans-serif;color:#243247">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:auto;background:#fff">
          <tr><td style="padding:24px;background:#14243b;color:#fff"><strong style="color:#e3bd67;letter-spacing:2px">NORTHSTAR</strong><br><span style="font-size:12px;color:#d9e0ea">PASSWORD RESET</span></td></tr>
          <tr><td style="padding:30px">
            <h1 style="color:#14243b;font-size:26px">Reset your password</h1>
            <p style="color:#435168;line-height:1.7">Hello ${safeName}, use the button below to choose a new back-office password.</p>
            <p><a href="${resetUrl}" style="display:inline-block;padding:12px 18px;background:#c5a059;color:#0c132a;text-decoration:none;font-weight:bold">Reset password</a></p>
            <p style="color:#5a6678;font-size:13px;line-height:1.7">This link expires in 30 minutes and can only be used once. If you did not request this, you can ignore this email.</p>
          </td></tr>
        </table>
      </body></html>
    `,
  };
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);
}
