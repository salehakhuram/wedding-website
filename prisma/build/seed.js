"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new client_1.PrismaClient();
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
            title: 'Eternal Promises in Tuscany',
            category: 'Baraat',
            imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
            aspectRatio: 'portrait',
            featured: true,
            sortOrder: 1,
            photographer: 'Aura Lead Director',
        },
        {
            title: 'Golden Hour Courtyard Vows',
            category: 'Walima',
            imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1400&auto=format&fit=crop',
            aspectRatio: 'portrait',
            featured: true,
            sortOrder: 2,
            photographer: 'Aura Lead Director',
        },
        {
            title: 'Vibrant Mehendi Symphony',
            category: 'Mehendi',
            imageUrl: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1400&auto=format&fit=crop',
            aspectRatio: 'landscape',
            featured: true,
            sortOrder: 3,
            photographer: 'Aura Associate Team',
        },
        {
            title: 'Pre-Wedding Sunset Reflections',
            category: 'Pre-Wedding',
            imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1400&auto=format&fit=crop',
            aspectRatio: 'portrait',
            featured: true,
            sortOrder: 4,
            photographer: 'Aura Lead Director',
        },
        {
            title: 'Bridal Heirloom Detail',
            category: 'Portraits',
            imageUrl: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1400&auto=format&fit=crop',
            aspectRatio: 'portrait',
            featured: true,
            sortOrder: 5,
            photographer: 'Aura Lead Director',
        },
        {
            title: 'High Fashion Royal Reception',
            category: 'Editorial',
            imageUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1400&auto=format&fit=crop',
            aspectRatio: 'landscape',
            featured: true,
            sortOrder: 6,
            photographer: 'Aura Associate Team',
        },
        {
            title: 'Royal Procession Elegance',
            category: 'Baraat',
            imageUrl: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1400&auto=format&fit=crop',
            aspectRatio: 'portrait',
            featured: false,
            sortOrder: 7,
            photographer: 'Aura Lead Director',
        },
        {
            title: 'Lakeside Pre-Wedding Romance',
            category: 'Pre-Wedding',
            imageUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1400&auto=format&fit=crop',
            aspectRatio: 'landscape',
            featured: false,
            sortOrder: 8,
            photographer: 'Aura Associate Team',
        },
        {
            title: 'Velvet & Jewels Couture',
            category: 'Mehendi',
            imageUrl: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=1400&auto=format&fit=crop',
            aspectRatio: 'portrait',
            featured: false,
            sortOrder: 9,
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
            clientPhone: '+1 (555) 234-5678',
            eventDate: '2026-09-15',
            eventType: 'Baraat & Wedding',
            location: 'The Ritz Carlton Grand Ballroom, New York',
            packageName: 'Signature Collection',
            addOns: JSON.stringify(['Drone Coverage', 'Parent Albums']),
            budgetRange: '$4,000 - $6,000',
            message: 'Looking forward to capturing our royal wedding day with your signature high-fashion aesthetic.',
            status: 'CONFIRMED',
            totalAmount: 5100.0,
            depositAmount: 1200.0,
        },
        {
            bookingRef: 'AUR-4490',
            clientName: 'Sophia & Marcus Vance',
            clientEmail: 'sophia.vance@example.com',
            clientPhone: '+1 (555) 876-5432',
            eventDate: '2026-10-02',
            eventType: 'Pre-Wedding & Sunset Shoot',
            location: 'Villa D\'Este, Lake Como, Italy',
            packageName: 'Essential Collection',
            addOns: JSON.stringify(['Express 48h Delivery']),
            budgetRange: '$3,000 - $5,000',
            message: 'We want an editorial sunset shoot by the water.',
            status: 'PENDING',
            totalAmount: 3100.0,
            depositAmount: 800.0,
        },
        {
            bookingRef: 'AUR-7731',
            clientName: 'Ayesha & Daniyal Malik',
            clientEmail: 'ayesha.malik@example.com',
            clientPhone: '+1 (555) 432-1098',
            eventDate: '2026-11-20',
            eventType: 'Walima Ceremony',
            location: 'The Serena Palace Hotel, Islamabad',
            packageName: 'Royal Grand Luxe',
            addOns: JSON.stringify(['Same-Day Edit Video Reel']),
            budgetRange: '$7,000+',
            message: 'Multi-day grand celebration with 600 invited guests.',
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
            name: 'Elena Rostova',
            email: 'elena.r@luxuryevents.com',
            phone: '+1 (555) 998-2233',
            subject: 'Destination Wedding in Santorini - June 2027',
            message: 'Hello! I am a wedding planner organizing a 3-day luxury wedding in Oia, Santorini. Are you available for summer 2027?',
            status: 'UNREAD',
        },
        {
            name: 'Bilal Chaudhry',
            email: 'bilal.chaudhry@example.com',
            phone: '+1 (555) 112-9988',
            subject: 'Engagement Ceremony Inquiry',
            message: 'Hi team AURA, we loved your Walima portfolio! We are planning a 150-guest engagement party in December.',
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
            title: '10 Essential Tips for Timeless & Editorial Wedding Portraits',
            slug: '10-essential-tips-timeless-wedding-portraits',
            excerpt: 'Discover how lighting, posture, and authentic emotion come together to craft heirlooms that never go out of style.',
            content: `
# 10 Essential Tips for Timeless & Editorial Wedding Portraits

Wedding photography is more than recording events — it is capturing the romance, quiet glances, and royal heritage of your union.

### 1. Master the Golden Hour
Schedule 30 minutes of your wedding timeline right before sunset. Soft golden light flatters skin tones and adds a magical glow to bridal couture.

### 2. Embrace Motion Over Rigid Poses
Rather than holding a stiff pose, walk slowly together, laugh naturally, and let the veil catch the gentle breeze. Natural motion translates to timeless magazine-style editorial stills.

### 3. Focus on Subtle Heirloom Details
Your jewelry, handwritten vows, bespoke footwear, and floral arrangements tell a vital sub-story of your heritage.
      `,
            category: 'Photography Tips',
            author: 'Aura Lead Director',
            coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
            readTime: '6 min read',
            published: true,
        },
        {
            title: 'Real Wedding Story: Zara & Hamza’s Royal Romance in Lake Como',
            slug: 'real-wedding-story-zara-hamza-lake-como',
            excerpt: 'Step inside a fairytale 3-day Italian celebration featuring velvet bridal couture, candlelit banquets, and sunset speedboat portraits.',
            content: `
# Real Wedding Story: Zara & Hamza’s Royal Romance in Lake Como

Nestled along the serene shores of Lake Como, Zara & Hamza united in a breathtaking ceremony framed by ancient cypress trees and white garden roses.

From the vibrant Mehendi afternoon under olive trees to the grand candlelit reception, every moment was crafted to perfection.
      `,
            category: 'Real Weddings',
            author: 'Editorial Team',
            coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop',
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
            coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
            photos: {
                create: [
                    {
                        title: 'First Look Kiss',
                        imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
                        isFavorite: true,
                        sortOrder: 1,
                    },
                    {
                        title: 'Bridal Portrait in Light',
                        imageUrl: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1400&auto=format&fit=crop',
                        isFavorite: true,
                        sortOrder: 2,
                    },
                    {
                        title: 'Sunset Emerald Courtyard',
                        imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1400&auto=format&fit=crop',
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
