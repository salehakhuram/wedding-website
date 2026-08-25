import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { passcode } = body;

    if (!passcode) {
      return NextResponse.json({ error: 'Passcode is required.' }, { status: 400 });
    }

    const gallery = await prisma.clientGallery.findUnique({
      where: { passcode: passcode.trim().toUpperCase() },
      include: {
        photos: {
          orderBy: { sortOrder: 'asc' },
        },
      },
    });

    if (!gallery) {
      return NextResponse.json(
        { error: 'Invalid access passcode. Please check your wedding invitation email for your unique PIN.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, gallery });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to access client gallery' }, { status: 500 });
  }
}
