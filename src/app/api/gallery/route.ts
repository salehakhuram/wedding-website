import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyJWT } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');

    const where: any = {};
    if (category && category !== 'All') {
      where.category = category;
    }
    if (featured === 'true') {
      where.featured = true;
    }

    const images = await prisma.galleryImage.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json({ images });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch gallery images' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('aura_token')?.value;

    if (!token || !(await verifyJWT(token))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { title, category, imageUrl, aspectRatio = 'portrait', featured = false, photographer = 'Aura Lead Team' } = body;

    if (!title || !category || !imageUrl) {
      return NextResponse.json({ error: 'Title, category, and image URL are required.' }, { status: 400 });
    }

    const newImage = await prisma.galleryImage.create({
      data: {
        title: title.trim(),
        category: category.trim(),
        imageUrl: imageUrl.trim(),
        aspectRatio,
        featured: Boolean(featured),
        photographer: photographer.trim(),
      },
    });

    return NextResponse.json({ success: true, image: newImage });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add gallery image' }, { status: 500 });
  }
}
