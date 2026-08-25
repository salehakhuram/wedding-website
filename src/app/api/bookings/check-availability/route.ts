import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const ref = searchParams.get('ref');

    if (ref) {
      // Lookup specific booking by reference ID
      const booking = await prisma.booking.findUnique({
        where: { bookingRef: ref.trim().toUpperCase() },
      });
      if (!booking) {
        return NextResponse.json({ error: 'Booking reference not found.' }, { status: 404 });
      }
      return NextResponse.json({ booking });
    }

    // Get list of all dates currently reserved or confirmed
    const activeBookings = await prisma.booking.findMany({
      where: {
        status: { in: ['PENDING', 'CONFIRMED'] },
      },
      select: {
        eventDate: true,
        status: true,
        eventType: true,
      },
    });

    const bookedDates = activeBookings.map((b) => ({
      date: b.eventDate,
      status: b.status,
      eventType: b.eventType,
    }));

    return NextResponse.json({ bookedDates });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to query availability.' }, { status: 500 });
  }
}
