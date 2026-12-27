import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blog-posts";

export const metadata: Metadata = {
  title: "Bali Proposal Planning Blog",
  description:
    "Expert guides on planning the perfect marriage proposal in Bali — best locations, timing, costs, and real stories from couples who said yes.",
  openGraph: {
    title: "Bali Proposal Planning Blog",
    description:
      "Expert guides on planning the perfect marriage proposal in Bali.",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
  alternates: {
    canonical: "https://www.flawlessbaliproposal.com/blog",
  },
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <main className="bg-navy text-white min-h-screen">
      <Header />

      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl mb-4">
            The <span className="text-primary">Journal</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl">
            Expert guides, real stories, and insider knowledge to help you plan
            the perfect proposal in Bali.
          </p>
        </div>
      </section>

      {/* Featured post */}
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          <Link
            href={`/blog/${featured.slug}`}
            className="group block relative rounded-2xl overflow-hidden"
          >
            <div className="aspect-[21/9] relative">
              <Image
                src={featured.heroImage}
                alt={featured.heroAlt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 1200px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-primary text-xs font-semibold tracking-widest uppercase">
                  Featured
                </span>
                <span className="text-white/40 text-xs">
                  {formatDate(featured.publishedAt)}
                </span>
                <span className="text-white/40 text-xs">
                  {featured.readTime} min read
                </span>
              </div>
              <h2 className="font-playfair text-2xl md:text-4xl mb-3 group-hover:text-primary transition-colors duration-300">
                {featured.title}
              </h2>
              <p className="text-white/70 max-w-2xl text-sm md:text-base line-clamp-2">
                {featured.excerpt}
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Post grid */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block"
              >
                <div className="relative rounded-xl overflow-hidden mb-4">
                  <div className="aspect-[16/9] relative">
                    <Image
                      src={post.heroImage}
                      alt={post.heroAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 600px"
                    />
                    <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/10 transition-colors duration-300" />
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-primary/80 text-xs font-medium tracking-wide uppercase">
                    {post.tags[0]}
                  </span>
                  <span className="text-white/40 text-xs">
                    {formatDate(post.publishedAt)}
                  </span>
                  <span className="text-white/40 text-xs">
                    {post.readTime} min read
                  </span>
                </div>
                <h3 className="font-playfair text-xl md:text-2xl mb-2 group-hover:text-primary transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-white/60 text-sm line-clamp-2">
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-playfair text-3xl md:text-4xl mb-4">
            Ready to Start Planning?
          </h2>
          <p className="text-white/60 mb-8">
            Book a free 30-minute consultation and tell us your vision.
          </p>
          <a
            href="https://wa.me/message/FEWKZ5ZBGMRCP1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block"
          >
            Free Consultation
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
