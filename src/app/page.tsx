import Hero from '@/components/home/Hero';
import FeaturedGalleries from '@/components/home/FeaturedGalleries';
import AboutTeaser from '@/components/home/AboutTeaser';
import ServicesOverview from '@/components/home/ServicesOverview';
import Testimonials from '@/components/home/Testimonials';
import InstagramFeed from '@/components/home/InstagramFeed';
import CtaBanner from '@/components/home/CtaBanner';
import { prisma } from '@/lib/db';

export const revalidate = 60; // Refresh every 60 seconds

async function getFeaturedImages() {
  try {
    const images = await prisma.galleryImage.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
    return images;
  } catch (error) {
    console.error('Error loading gallery images:', error);
    return [];
  }
}

export default async function HomePage() {
  const images = await getFeaturedImages();

  return (
    <>
      <Hero />
      <FeaturedGalleries initialItems={images} />
      <AboutTeaser />
      <ServicesOverview />
      <Testimonials />
      <InstagramFeed />
      <CtaBanner />
    </>
  );
}
