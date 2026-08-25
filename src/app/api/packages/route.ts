import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyJWT } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const packages = await prisma.package.findMany({
      orderBy: { sortOrder: 'asc' },
    });

    const parsedPackages = packages.map((pkg) => ({
      ...pkg,
      includes: JSON.parse(pkg.includes || '[]'),
    }));

    return NextResponse.json({ packages: parsedPackages });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch packages' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('aura_token')?.value;

    if (!token || !(await verifyJWT(token))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, name, price, deposit, tagline, includes, popular } = body;

    const updated = await prisma.package.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(price !== undefined && { price: parseFloat(price) }),
        ...(deposit !== undefined && { deposit: parseFloat(deposit) }),
        ...(tagline && { tagline }),
        ...(includes && { includes: JSON.stringify(includes) }),
        ...(popular !== undefined && { popular: Boolean(popular) }),
      },
    });

    return NextResponse.json({ success: true, package: updated });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update package' }, { status: 500 });
  }
}
