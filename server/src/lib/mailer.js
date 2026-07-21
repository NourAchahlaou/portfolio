import nodemailer from 'nodemailer';

let _transporter = null;

export const getMailer = () => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return null;

  if (!_transporter) {
    _transporter = nodemailer.createTransport({
      host:   process.env.SMTP_HOST || 'smtp.gmail.com',
      port:   Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return _transporter;
};

export const sendContactEmail = async ({ name, email, subject, body }) => {
  const mailer = getMailer();
  if (!mailer) return; // SMTP not configured — silently skip

  await mailer.sendMail({
    from:    `"Portfolio Contact" <${process.env.SMTP_USER}>`,
    to:      process.env.CONTACT_TO || process.env.SMTP_USER,
    replyTo: email,
    subject: `[Portfolio] ${subject || 'New message'} — from ${name}`,
    html: `
      <h2 style="font-family:sans-serif">New portfolio message</h2>
      <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
      <p><strong>Subject:</strong> ${subject || '—'}</p>
      <hr/>
      <p style="white-space:pre-wrap">${body}</p>
    `,
  });
};
