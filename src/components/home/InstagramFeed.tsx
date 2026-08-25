import Image from 'next/image';
import { Instagram, Heart, MessageCircle } from 'lucide-react';

const INSTA_POSTS = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=800&auto=format&fit=crop',
    likes: '4.8k',
    comments: '294',
    caption: 'Baraat procession & imperial bridal dupatta details. Islamabad luxury wedding series.',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
    likes: '5.2k',
    comments: '412',
    caption: 'Intricate bridal Mehendi henna art & gold Kundan rings.',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop',
    likes: '3.9k',
    comments: '184',
    caption: 'Mayun afternoon glow with marigold floral backdrops in Lahore.',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop',
    likes: '6.1k',
    comments: '520',
    caption: 'Grand Walima dinner reception entrance under crystal chandeliers.',
  },
];

export default function InstagramFeed() {
  return (
    <section className="py-20 bg-brand-dark border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
              Social Journal
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-white font-light mt-1">
              Follow Our Stories @AuraStudioWeddings
            </h2>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-charcoal border border-gray-800 text-brand-gold hover:text-white hover:border-brand-gold text-xs uppercase tracking-widest transition-all"
          >
            <Instagram className="w-4 h-4" />
            Follow on Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INSTA_POSTS.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative h-64 rounded-xl overflow-hidden glass-card"
            >
              <Image
                src={post.url}
                alt={post.caption}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 z-10">
                <div className="flex items-center justify-end text-brand-gold">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-white line-clamp-2 font-light">{post.caption}</p>
                  <div className="flex items-center gap-4 text-gray-300 text-xs mt-2 pt-2 border-t border-white/20">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {post.comments}
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
