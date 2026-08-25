import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { sendBookingConfirmationEmail, sendAdminBookingAlert } from '@/lib/mailer';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifyJWT } from '@/lib/auth';
import { cookies } from 'next/headers';

// Helper to generate unique booking reference e.g., AUR-8921
function generateBookingRef(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `AUR-${randomDigits}`;
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
    const rateCheck = checkRateLimit(`booking-${ip}`, 3, 60000);
    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Too many booking requests. Please wait 1 minute before submitting again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const {
      clientName,
      clientEmail,
      clientPhone,
      eventDate,
      eventType,
      location,
      packageName,
      addOns = [],
      budgetRange,
      message,
      honeypot, // Bot protection honeypot field
    } = body;

    // Honeypot bot protection check
    if (honeypot) {
      return NextResponse.json({ success: true, message: 'Request processed' });
    }

    // Input Validation
    if (!clientName || !clientEmail || !clientPhone || !eventDate || !eventType || !packageName || !location) {
      return NextResponse.json(
        { error: 'Please complete all required fields (Name, Email, Phone, Event Date, Type, Package, Location).' },
        { status: 400 }
      );
    }

    // CRITICAL REQUIREMENT: Real-Time Double-Booking Prevention Check
    const existingBooking = await prisma.booking.findFirst({
      where: {
        eventDate: eventDate.trim(),
        status: { in: ['PENDING', 'CONFIRMED'] },
      },
    });

    if (existingBooking) {
      return NextResponse.json(
        {
          error: `We are already reserved for ${eventDate}. Please select another date from our availability calendar or reach out to us directly for waitlist arrangements.`,
        },
        { status: 409 }
      );
    }

    const bookingRef = generateBookingRef();
    const addOnsJson = JSON.stringify(Array.isArray(addOns) ? addOns : []);

    // Create Booking Record in Database
    const booking = await prisma.booking.create({
      data: {
        bookingRef,
        clientName: clientName.trim(),
        clientEmail: clientEmail.toLowerCase().trim(),
        clientPhone: clientPhone.trim(),
        eventDate: eventDate.trim(),
        eventType: eventType.trim(),
        location: location.trim(),
        packageName: packageName.trim(),
        addOns: addOnsJson,
        budgetRange: budgetRange || 'Standard',
        message: message ? message.trim() : '',
        status: 'PENDING',
      },
    });

    // Send Confirmation Email to Client & Alert to Studio Admin asynchronously
    sendBookingConfirmationEmail({
      bookingRef,
      clientName,
      clientEmail,
      eventDate,
      eventType,
      packageName,
    }).catch(console.error);

    sendAdminBookingAlert({
      bookingRef,
      clientName,
      clientEmail,
      clientPhone,
      eventDate,
      eventType,
      packageName,
      location,
    }).catch(console.error);

    return NextResponse.json({
      success: true,
      bookingRef: booking.bookingRef,
      message: 'Your booking request has been submitted successfully! We have sent a confirmation email.',
      booking,
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ error: 'Failed to process booking request.' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('aura_token')?.value;

    if (!token || !(await verifyJWT(token))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    const where = status && status !== 'ALL' ? { status } : {};
    const bookings = await prisma.booking.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ bookings });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve bookings' }, { status: 500 });
  }
}
