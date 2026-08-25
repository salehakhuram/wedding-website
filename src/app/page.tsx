import Hero from '@/components/home/Hero';
import FeaturedGalleries from '@/components/home/FeaturedGalleries';
import AboutTeaser from '@/components/home/AboutTeaser';
import ServicesOverview from '@/components/home/ServicesOverview';
import Testimonials from '@/components/home/Testimonials';
import InstagramFeed from '@/components/home/InstagramFeed';
import CtaBanner from '@/components/home/CtaBanner';
import { prisma } from '@/lib/db';
import { DEFAULT_GALLERY_IMAGES } from '@/lib/default-gallery';

export const revalidate = 60; // Refresh every 60 seconds

async function getFeaturedImages() {
  try {
    const images = await prisma.galleryImage.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
    if (images && images.length > 0) return images;
    return DEFAULT_GALLERY_IMAGES;
  } catch (error) {
    console.error('Error loading gallery images:', error);
    return DEFAULT_GALLERY_IMAGES;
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
