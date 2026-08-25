import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, Clock, User, ArrowRight } from 'lucide-react';
import { prisma } from '@/lib/db';

export const revalidate = 60;

async function getBlogPosts() {
  try {
    return await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    });
  } catch (error) {
    return [];
  }
}

export default async function JournalPage() {
  const posts = await getBlogPosts();

  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
            Editorial Publications
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light">
            The AURA Wedding Journal
          </h1>
          <p className="text-gray-400 text-sm font-light leading-relaxed">
            Stories of grand celebrations, wedding timeline advice, lighting guides, and behind-the-scenes photography secrets.
          </p>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] uppercase tracking-widest text-brand-gold bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-brand-gold/30">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-brand-gold" />
                      {post.author}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-gold" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl text-white font-normal group-hover:text-brand-gold transition-colors leading-snug">
                    {post.title}
                  </h2>

                  <p className="text-xs text-gray-400 font-light leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold font-medium group-hover:underline">
                  Read Journal Story
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
