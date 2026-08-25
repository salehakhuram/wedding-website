import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding for AURA Studio...');

  // Clean existing data
  await prisma.clientPhoto.deleteMany({});
  await prisma.clientGallery.deleteMany({});
  await prisma.blogPost.deleteMany({});
  await prisma.inquiry.deleteMany({});
  await prisma.galleryImage.deleteMany({});
  await prisma.booking.deleteMany({});
  await prisma.package.deleteMany({});
  await prisma.admin.deleteMany({});

  // 1. Seed Admin User
  const passwordHash = await bcrypt.hash('admin123', 10);
  const admin = await prisma.admin.create({
    data: {
      email: 'admin@aurastudio.com',
      passwordHash,
      name: 'AURA Creative Director',
      role: 'SUPER_ADMIN',
    },
  });
  console.log(`✅ Admin created: ${admin.email}`);

  // 2. Seed Packages
  const packages = [
    {
      name: 'Essential Collection',
      slug: 'essential-collection',
      tagline: 'Ideal for intimate ceremonies and refined micro-weddings.',
      price: 2800,
      deposit: 800,
      duration: '6 Hours Coverage',
      photosCount: '400+ Color-Graded High-Res Photos',
      popular: false,
      sortOrder: 1,
      includes: JSON.stringify([
        'Lead Photographer + Assistant',
        '6 Hours of Continuous High-Resolution Coverage',
        '400+ High-Resolution Hand-Edited Digital Images',
        'Private Online Proofing Gallery with 10-Year Cloud Storage',
        'Print Release & High-Speed Full Resolution Downloads',
        'Sneak Peek Highlights delivered within 48 Hours',
      ]),
    },
    {
      name: 'Signature Collection',
      slug: 'signature-collection',
      tagline: 'Our most requested comprehensive full-day wedding experience.',
      price: 4500,
      deposit: 1200,
      duration: '10 Hours Coverage',
      photosCount: '750+ Color-Graded High-Res Photos',
      popular: true,
      sortOrder: 2,
      includes: JSON.stringify([
        '2 Senior Lead Photographers + Drone Pilot',
        '10 Hours of Full-Day Coverage (Getting Ready to First Dance)',
        '750+ Professionally Color-Graded & Retouched Images',
        'Complimentary 2-Hour Pre-Wedding / Engagement Shoot',
        'High-Definition 4K Aerial Drone Coverage (Venue & Ceremony)',
        '12x12 Custom Handcrafted Italian Leather Heirloom Album (30 pages)',
        'Private Password-Protected Client Gallery for Family & Guests',
        'Express Sneak Peek Gallery (50+ Images) in 24 Hours',
      ]),
    },
    {
      name: 'Royal Grand Luxe',
      slug: 'royal-grand-luxe',
      tagline: 'The ultimate multi-day editorial experience for grand destination celebrations.',
      price: 7200,
      deposit: 2000,
      duration: '2 Full Days Coverage',
      photosCount: '1200+ Color-Graded High-Res Photos',
      popular: false,
      sortOrder: 3,
      includes: JSON.stringify([
        'Full Creative Team: 3 Master Photographers + 2 Cinematographers',
        'Unlimited Hours Coverage across 2 Event Days (Mehendi / Baraat / Walima)',
        '1200+ Master-Retouched High-Resolution Photographs',
        'Full Pre-Wedding Editorial Shoot with Stylist & Location Scouting',
        '4K Cinematic Wedding Highlight Film (3-5 mins) + Full Ceremony Reel',
        '2 Parent Heirloom Albums (10x10) + 1 Grand Couple Album (14x11)',
        'Same-Day Edit Video Reel presented at Reception Dinner',
        'VIP Express Delivery within 14 Business Days',
      ]),
    },
  ];

  for (const pkg of packages) {
    await prisma.package.create({ data: pkg });
  }
  console.log('✅ Packages seeded.');

  // 3. Seed Gallery Images
  const galleryImages = [
    {
      title: 'Bridal Henna & Intricate Mehendi Details',
      category: 'Mehendi & Mayun',
      imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'landscape',
      featured: true,
      sortOrder: 1,
      photographer: 'Aura Lead Director',
    },
    {
      title: 'Mayun Yellow Floral Elegance & Glow',
      category: 'Mehendi & Mayun',
      imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'portrait',
      featured: true,
      sortOrder: 2,
      photographer: 'Aura Associate Team',
    },
    {
      title: 'Mehendi Sangeet & Dholki Celebrations',
      category: 'Mehendi & Mayun',
      imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'landscape',
      featured: true,
      sortOrder: 3,
      photographer: 'Aura Associate Team',
    },
    {
      title: 'Royal Baraat Entry & Imperial Red Lehenga',
      category: 'Baraat & Nikkah',
      imageUrl: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'portrait',
      featured: true,
      sortOrder: 4,
      photographer: 'Aura Lead Director',
    },
    {
      title: 'Nikkah Signature Ceremony Moment',
      category: 'Baraat & Nikkah',
      imageUrl: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'landscape',
      featured: true,
      sortOrder: 5,
      photographer: 'Aura Associate Team',
    },
    {
      title: 'Baraat Royal Groom Sherwani Portrait',
      category: 'Baraat & Nikkah',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'portrait',
      featured: true,
      sortOrder: 6,
      photographer: 'Aura Lead Director',
    },
    {
      title: 'Grand Walima Crystal Ballroom Reception',
      category: 'Walima',
      imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'portrait',
      featured: true,
      sortOrder: 7,
      photographer: 'Aura Lead Director',
    },
    {
      title: 'Walima Candlelit Banquet Stage Setup',
      category: 'Walima',
      imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'landscape',
      featured: true,
      sortOrder: 8,
      photographer: 'Aura Associate Team',
    },
    {
      title: 'Walima Reception Evening Couple Portrait',
      category: 'Walima',
      imageUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'portrait',
      featured: true,
      sortOrder: 9,
      photographer: 'Aura Lead Director',
    },
    {
      title: 'Traditional Bridal Lehenga & Passa Detail',
      category: 'Bridal & Couple Portraits',
      imageUrl: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'portrait',
      featured: true,
      sortOrder: 10,
      photographer: 'Aura Lead Director',
    },
    {
      title: 'Couples Walima Garden Portrait',
      category: 'Bridal & Couple Portraits',
      imageUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'landscape',
      featured: true,
      sortOrder: 11,
      photographer: 'Aura Associate Team',
    },
    {
      title: 'Royal Heritage Bridal Veil Portrait',
      category: 'Bridal & Couple Portraits',
      imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'portrait',
      featured: true,
      sortOrder: 12,
      photographer: 'Aura Lead Director',
    },
    {
      title: 'Royal Red Zardozi Embroidery Craftsmanship',
      category: 'Details & Heritage',
      imageUrl: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'portrait',
      featured: true,
      sortOrder: 13,
      photographer: 'Aura Lead Director',
    },
    {
      title: 'Emerald & Gold Kundan Jewelry Heirloom',
      category: 'Details & Heritage',
      imageUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1400&auto=format&fit=crop',
      aspectRatio: 'portrait',
      featured: true,
      sortOrder: 14,
      photographer: 'Aura Lead Director',
    },
  ];

  for (const img of galleryImages) {
    await prisma.galleryImage.create({ data: img });
  }
  console.log('✅ Gallery images seeded.');

  // 4. Seed Bookings
  const bookings = [
    {
      bookingRef: 'AUR-8921',
      clientName: 'Zara & Hamza Alvi',
      clientEmail: 'zara.alvi@example.com',
      clientPhone: '+92 300 1234567',
      eventDate: '2026-09-15',
      eventType: 'Baraat & Nikkah Ceremony',
      location: 'Serena Hotel Grand Ballroom, Islamabad',
      packageName: 'Signature Collection',
      addOns: JSON.stringify(['Drone Coverage', 'Parent Albums']),
      budgetRange: '$4,000 - $6,000',
      message: 'Looking forward to capturing our 3-day royal Pakistani wedding with your signature fine-art aesthetic.',
      status: 'CONFIRMED',
      totalAmount: 5100.0,
      depositAmount: 1200.0,
    },
    {
      bookingRef: 'AUR-4490',
      clientName: 'Ayesha & Daniyal Malik',
      clientEmail: 'ayesha.malik@example.com',
      clientPhone: '+92 321 9876543',
      eventDate: '2026-10-02',
      eventType: 'Vibrant Mehendi Night',
      location: 'Faletti\'s Hotel Courtyard, Lahore',
      packageName: 'Essential Collection',
      addOns: JSON.stringify(['Express 48h Delivery']),
      budgetRange: '$3,000 - $5,000',
      message: 'We want colorful documentary coverage of our Sangeet & Mehendi night.',
      status: 'PENDING',
      totalAmount: 3100.0,
      depositAmount: 800.0,
    },
    {
      bookingRef: 'AUR-7731',
      clientName: 'Fatima & Shahzaib Chaudhry',
      clientEmail: 'fatima.c@example.com',
      clientPhone: '+92 333 4567890',
      eventDate: '2026-11-20',
      eventType: 'Grand Walima Reception',
      location: 'Pearl Continental, Karachi',
      packageName: 'Royal Grand Luxe',
      addOns: JSON.stringify(['Same-Day Edit Video Reel']),
      budgetRange: '$7,000+',
      message: 'Multi-day grand royal celebration with 800 invited guests.',
      status: 'CONFIRMED',
      totalAmount: 7800.0,
      depositAmount: 2000.0,
    },
  ];

  for (const b of bookings) {
    await prisma.booking.create({ data: b });
  }
  console.log('✅ Bookings seeded.');

  // 5. Seed Inquiries
  const inquiries = [
    {
      name: 'Mahnoor Khan',
      email: 'mahnoor.k@example.com',
      phone: '+92 301 5554433',
      subject: 'Destination Wedding in Hunza Valley - October 2026',
      message: 'Hello! We are organizing a 3-day luxury destination wedding in Hunza. Are you available?',
      status: 'UNREAD',
    },
    {
      name: 'Bilal Chaudhry',
      email: 'bilal.chaudhry@example.com',
      phone: '+92 312 1129988',
      subject: 'Nikkah & Walima Inquiry',
      message: 'Hi team AURA, we loved your Walima & Baraat portfolio! We are planning a 500-guest wedding in Lahore.',
      status: 'READ',
    },
  ];

  for (const inq of inquiries) {
    await prisma.inquiry.create({ data: inq });
  }
  console.log('✅ Inquiries seeded.');

  // 6. Seed Blog Posts
  const blogPosts = [
    {
      title: 'Planning a Royal Pakistani Wedding: Mehendi, Nikkah & Walima Timeline Guide',
      slug: 'planning-royal-pakistani-wedding-timeline-guide',
      excerpt: 'Discover how to balance lighting, bridal couture changes, and grand venue entry timings across your multi-day events.',
      content: `
# Planning a Royal Pakistani Wedding: Mehendi, Nikkah & Walima Timeline Guide

Pakistani weddings are rich multi-day celebrations of heritage, family union, and royal couture.

### 1. Mehendi & Mayun (Vibrant Celebrations)
Schedule your bridal Mehendi portraits before guests arrive to capture intricate henna designs in soft natural light.

### 2. Nikkah & Baraat Grand Entry
Ensure your photographer has 45 minutes reserved for formal family group portraits and royal bridal dupatta unveilings.

### 3. Walima Elegance
The Walima reception calls for candlelit ambient photography and high-fashion couple portraits in grand ballrooms.
      `,
      category: 'Wedding Guide',
      author: 'Aura Lead Director',
      coverImage: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=1200&auto=format&fit=crop',
      readTime: '6 min read',
      published: true,
    },
    {
      title: 'Real Wedding Story: Zara & Hamza’s Grand Baraat & Walima in Islamabad',
      slug: 'real-wedding-story-zara-hamza-islamabad',
      excerpt: 'Step inside a fairytale 3-day Pakistani celebration featuring hand-embroidered velvet lehengas, candlelit banquets, and grand architectural portraits.',
      content: `
# Real Wedding Story: Zara & Hamza’s Grand Baraat & Walima in Islamabad

Zara & Hamza united in a breathtaking Nikkah ceremony framed by white garden roses and imperial Mughal architecture.

From the vibrant Mehendi afternoon under marigold floral setups to the grand candlelit Walima, every moment was captured with regal elegance.
      `,
      category: 'Real Weddings',
      author: 'Editorial Team',
      coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop',
      readTime: '8 min read',
      published: true,
    },
  ];

  for (const post of blogPosts) {
    await prisma.blogPost.create({ data: post });
  }
  console.log('✅ Blog posts seeded.');

  // 7. Seed Client Gallery
  const clientGallery = await prisma.clientGallery.create({
    data: {
      passcode: 'AUR-2026-LOVE',
      clientName: 'Zara & Hamza',
      coupleNames: 'Zara & Hamza Alvi',
      eventDate: '2026-09-15',
      coverImage: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=1400&auto=format&fit=crop',
      photos: {
        create: [
          {
            title: 'Royal Bridal Reveal',
            imageUrl: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1400&auto=format&fit=crop',
            isFavorite: true,
            sortOrder: 1,
          },
          {
            title: 'Baraat Couple Royal Portrait',
            imageUrl: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=1400&auto=format&fit=crop',
            isFavorite: true,
            sortOrder: 2,
          },
          {
            title: 'Walima Reception Courtyard',
            imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1400&auto=format&fit=crop',
            isFavorite: false,
            sortOrder: 3,
          },
        ],
      },
    },
  });
  console.log(`✅ Client Proofing Gallery seeded with passcode: ${clientGallery.passcode}`);

  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
