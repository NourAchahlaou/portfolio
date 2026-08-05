import { Resend } from 'resend';

// Render's free tier blocks outbound SMTP ports (25/465/587), so raw
// nodemailer+Gmail SMTP times out there even with correct credentials.
// Resend sends over HTTPS instead, which isn't blocked.
//
// Setup:
//   1. Sign up at https://resend.com (free tier is enough for a contact form)
//   2. Create an API key, set it as RESEND_API_KEY
//   3. Without a verified custom domain, Resend restricts you to sending
//      FROM their shared address (onboarding@resend.dev) and only TO the
//      email address on your Resend account - which is exactly what a
//      personal contact form needs. Verify a domain later if you ever want
//      to send from your own address instead.

let _resend = null;

const getResend = () => {
  if (!process.env.RESEND_API_KEY) return null;
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY);
  return _resend;
};

export const sendContactEmail = async ({ name, email, subject, body }) => {
  const resend = getResend();
  if (!resend) return; // RESEND_API_KEY not configured  silently skip

  const { error } = await resend.emails.send({
    from:    process.env.RESEND_FROM || 'Portfolio Contact <onboarding@resend.dev>',
    to:      process.env.CONTACT_TO || 'achahlaou.nour@gmail.com',
    replyTo: email,
    subject: `[Portfolio] ${subject || 'New message'}  from ${name}`,
    html: `
      <h2 style="font-family:sans-serif">New portfolio message</h2>
      <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
      <p><strong>Subject:</strong> ${subject || ''}</p>
      <hr/>
      <p style="white-space:pre-wrap">${body}</p>
    `,
  });

  // Resend's SDK returns errors in the response rather than throwing, so
  // surface them the same way contactController.js already expects
  // (it catches rejected promises and logs err.message).
  if (error) throw new Error(error.message || 'Resend API error');
};
