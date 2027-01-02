'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  PlayCircle,
  Clock,
  Sparkles,
  ArrowUpRight,
  Search,
  X,
  CheckCircle2,
  BookOpen,
  ShoppingBag,
} from 'lucide-react';
import { SEO_VLOG_POSTS, VLOG_CATEGORIES } from '../../data/vlogs';
import { useStore } from '../../context/StoreContext';

export default function VlogDirectory() {
  const { websiteConfig } = useStore();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [activePost, setActivePost] = useState(null);

  const posts =
    Array.isArray(websiteConfig?.vlogPosts) && websiteConfig.vlogPosts.length > 0
      ? websiteConfig.vlogPosts
      : SEO_VLOG_POSTS;

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch = category === 'all' || post.category === category;
      const textMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        (post.keywords || []).some((k) => k.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [posts, category, query]);

  const featured = posts[0] || SEO_VLOG_POSTS[0];

  return (
    <div className="space-y-10">
      {/* Featured Editorial Vlog Hero Banner */}
      <section className="overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#233D30] via-[#1B2F25] to-[#121F18] shadow-2xl">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[360px]">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/85 via-transparent to-[#0D1712]/20" />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#E55A2B] px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-md">
              <PlayCircle size={13} /> Featured SEO Vlog
            </span>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-1.5 font-luxury text-[10px] font-bold tracking-[0.22em] text-[#E8C468] uppercase">
                <Sparkles size={12} className="text-[#FF7F50]" /> {featured.badge} · {featured.publishedAt}
              </span>
              <h1 className="mt-2.5 font-display text-2xl leading-tight font-semibold text-[#F3EADB] sm:text-4xl">
                {featured.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#CFC4B2]">{featured.excerpt}</p>

              <ul className="mt-4 space-y-1.5">
                {featured.highlights.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-xs text-[#E8C468]">
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#FF7F50]" />
                    <span className="text-[#F3EADB]/90">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActivePost(featured)}
                className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-[#FF7F50]"
              >
                <BookOpen size={14} /> Read Full Guide
              </button>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/55 bg-[#16261E] px-5 py-3 text-xs font-bold text-[#E8C468] transition hover:border-[#FF7F50] hover:text-white"
              >
                <ShoppingBag size={14} /> Explore Frames
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Pills + Search */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#355545] bg-[#1F352A] p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5">
          {VLOG_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#E8C468] font-bold text-[#16261E]'
                    : 'border border-[#355545] bg-[#16261E] text-[#CFC4B2] hover:border-[#D4AF37] hover:text-[#F3EADB]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#9BB0A3]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search eyewear vlogs..."
            className="w-full rounded-full border border-[#3B5C4B] bg-[#16261E] py-2 pr-4 pl-9 text-xs text-[#F3EADB] placeholder-[#8CA094] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      </div>

      {/* SEO Vlog Articles Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#355545] bg-[#1F352A] shadow-lg transition hover:-translate-y-1 hover:border-[#D4AF37]"
          >
            <button
              type="button"
              onClick={() => setActivePost(post)}
              className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#355545] text-left"
            >
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1712]/80 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 rounded-full border border-[#D4AF37]/55 bg-[#16261E]/85 px-2.5 py-0.5 font-luxury text-[9.5px] font-bold tracking-wider text-[#E8C468] uppercase backdrop-blur-xs">
                {post.badge}
              </span>
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#E55A2B] px-2.5 py-1 text-[10px] font-bold text-white shadow">
                <PlayCircle size={12} /> Watch / Read
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#9BB0A3]">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} className="text-[#FF7F50]" /> {post.readTime}
                  </span>
                  <span>{post.publishedAt}</span>
                </div>

                <h2 className="mt-2 font-display text-xl leading-snug font-semibold text-[#F3EADB] transition group-hover:text-[#E8C468]">
                  <button type="button" onClick={() => setActivePost(post)} className="text-left">
                    {post.title}
                  </button>
                </h2>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#CFC4B2]">{post.excerpt}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#355545] pt-3.5">
                <div className="flex flex-wrap gap-1">
                  {post.keywords.slice(0, 2).map((kw) => (
                    <span
                      key={kw}
                      className="rounded-md bg-[#16261E] px-2 py-0.5 text-[10px] font-medium text-[#E8C468]"
                    >
                      #{kw.split(' ')[0]}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#FF7F50] hover:text-[#E8C468]"
                >
                  Open <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Vlog Article Reader Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D4AF37]/60 bg-[#1F352A] shadow-2xl">
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#355545] bg-[#16261E] text-[#F3EADB] hover:border-[#E55A2B]"
            >
              <X size={16} />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#16261E]">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="h-full w-full object-cover object-[center_20%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F352A] via-transparent to-transparent" />
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E8C468]">
                <span className="rounded-full bg-[#E55A2B] px-3 py-0.5 text-[10px] font-bold text-white uppercase">
                  {activePost.badge}
                </span>
                <span>{activePost.readTime}</span>
                <span>·</span>
                <span>{activePost.author}</span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#F3EADB] sm:text-3xl">
                {activePost.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#F3EADB]/90">{activePost.body}</p>

              <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#16261E] p-4">
                <p className="font-luxury text-[10px] font-bold tracking-wider text-[#E8C468] uppercase">
                  Key Takeaways
                </p>
                <ul className="mt-2.5 space-y-2">
                  {activePost.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#CFC4B2]">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#FF7F50]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link
                  href="/shop"
                  onClick={() => setActivePost(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E55A2B] px-6 py-3 text-xs font-bold text-white hover:bg-[#FF7F50]"
                >
                  Shop Featured Eyewear <ArrowUpRight size={14} />
                </Link>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="rounded-full border border-[#3B5C4B] px-5 py-2.5 text-xs font-semibold text-[#CFC4B2] hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
