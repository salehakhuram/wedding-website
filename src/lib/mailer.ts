import nodemailer from 'nodemailer';

async function createTransporter() {
  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  // Fallback to Ethereal test account for instant out-of-the-box local testing
  const testAccount = await nodemailer.createTestAccount();
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
}

export async function sendBookingConfirmationEmail(booking: {
  bookingRef: string;
  clientName: string;
  clientEmail: string;
  eventDate: string;
  eventType: string;
  packageName: string;
}) {
  try {
    const transporter = await createTransporter();
    const fromAddress = process.env.SMTP_FROM || 'AURA Studio <bookings@aurastudio.com>';

    const htmlContent = `
      <div style="font-family: 'Georgia', serif; color: #111; max-width: 600px; margin: 0 auto; padding: 30px; background-color: #FAF7F2; border: 1px solid #E5C158;">
        <h1 style="text-align: center; color: #111; font-weight: 300; letter-spacing: 2px;">AURA STUDIO</h1>
        <p style="text-align: center; font-size: 12px; text-transform: uppercase; letter-spacing: 3px; color: #C5A880;">Fine Art Wedding Photography</p>
        <hr style="border: 0; height: 1px; background: #C5A880; margin: 20px 0;" />
        
        <h2 style="font-weight: 300;">Dear ${booking.clientName},</h2>
        <p style="font-size: 15px; line-height: 1.6; color: #333;">
          Thank you for choosing AURA Studio for your upcoming celebration. We have received your booking request for your <strong>${booking.eventType}</strong> on <strong>${booking.eventDate}</strong>.
        </p>

        <div style="background-color: #ffffff; padding: 20px; border-left: 3px solid #C5A880; margin: 20px 0;">
          <p style="margin: 5px 0;"><strong>Booking Reference:</strong> <span style="color: #C5A880;">${booking.bookingRef}</span></p>
          <p style="margin: 5px 0;"><strong>Event Type:</strong> ${booking.eventType}</p>
          <p style="margin: 5px 0;"><strong>Event Date:</strong> ${booking.eventDate}</p>
          <p style="margin: 5px 0;"><strong>Package Selected:</strong> ${booking.packageName}</p>
          <p style="margin: 5px 0;"><strong>Status:</strong> Pending Confirmation</p>
        </div>

        <p style="font-size: 14px; line-height: 1.6; color: #555;">
          Our Senior Creative Director will review your date availability and event details within 24 hours. Once confirmed, you will receive your deposit invoice and formal photography agreement.
        </p>

        <p style="font-size: 14px; line-height: 1.6; color: #555;">
          If you have any questions in the meantime, please reply directly to this email or reach us at <a href="mailto:concierge@aurastudio.com" style="color: #C5A880;">concierge@aurastudio.com</a>.
        </p>

        <hr style="border: 0; height: 1px; background: #E5E5E5; margin: 30px 0 15px 0;" />
        <p style="font-size: 11px; text-align: center; color: #888;">
          © ${new Date().getFullYear()} AURA Studio. All Rights Reserved.
        </p>
      </div>
    `;

    const info = await transporter.sendMail({
      from: fromAddress,
      to: booking.clientEmail,
      subject: `[AURA Studio] Booking Request Received - Ref #${booking.bookingRef}`,
      html: htmlContent,
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log(`✉️ Confirmation email sent! Ethereal Preview URL: ${previewUrl}`);
    }
    return true;
  } catch (error) {
    console.error('❌ Failed to send booking confirmation email:', error);
    return false;
  }
}

export async function sendAdminBookingAlert(booking: {
  bookingRef: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventDate: string;
  eventType: string;
  packageName: string;
  location: string;
}) {
  try {
    const transporter = await createTransporter();
    const fromAddress = process.env.SMTP_FROM || 'AURA Studio <bookings@aurastudio.com>';

    const htmlContent = `
      <div style="font-family: sans-serif; color: #111; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #111;">
        <h2 style="color: #111;">🚨 NEW BOOKING REQUEST</h2>
        <p>A new client has submitted a wedding shoot request!</p>
        <ul>
          <li><strong>Reference:</strong> ${booking.bookingRef}</li>
          <li><strong>Client Name:</strong> ${booking.clientName}</li>
          <li><strong>Email:</strong> ${booking.clientEmail}</li>
          <li><strong>Phone:</strong> ${booking.clientPhone}</li>
          <li><strong>Event Date:</strong> ${booking.eventDate}</li>
          <li><strong>Event Type:</strong> ${booking.eventType}</li>
          <li><strong>Location:</strong> ${booking.location}</li>
          <li><strong>Package:</strong> ${booking.packageName}</li>
        </ul>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/admin/bookings" style="background: #111; color: #fff; padding: 10px 15px; text-decoration: none; display: inline-block;">Manage Bookings in Admin Panel</a></p>
      </div>
    `;

    const info = await transporter.sendMail({
      from: fromAddress,
      to: process.env.ADMIN_EMAIL || 'admin@aurastudio.com',
      subject: `⚡ ALERT: New Booking Request #${booking.bookingRef} from ${booking.clientName}`,
      html: htmlContent,
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log(`✉️ Admin alert email preview: ${previewUrl}`);
    }
    return true;
  } catch (error) {
    console.error('❌ Failed to send admin alert email:', error);
    return false;
  }
}
