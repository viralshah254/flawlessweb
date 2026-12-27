import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts, getBlogPost, getAllBlogSlugs } from "@/data/blog-posts";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost(params.slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      images: [
        {
          url: post.heroImage,
          width: 1200,
          height: 630,
          alt: post.heroAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
    },
    alternates: {
      canonical: `https://www.flawlessbaliproposal.com/blog/${post.slug}`,
    },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function renderMarkdown(content: string) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={key++}
          className="font-playfair text-2xl md:text-3xl mt-12 mb-4 text-white"
        >
          {line.replace("## ", "")}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={key++}
          className="font-playfair text-xl md:text-2xl mt-10 mb-3 text-white"
        >
          {line.replace("### ", "")}
        </h3>
      );
    } else if (line.startsWith("- **")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].replace(/^- /, ""));
        i++;
      }
      elements.push(
        <ul key={key++} className="space-y-2 my-4 ml-4">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="text-white/70 leading-relaxed pl-4 border-l-2 border-primary/30"
              dangerouslySetInnerHTML={{
                __html: item
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
                  .replace(/\*(.*?)\*/g, "<em>$1</em>"),
              }}
            />
          ))}
        </ul>
      );
      continue;
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].replace(/^- /, ""));
        i++;
      }
      elements.push(
        <ul key={key++} className="space-y-2 my-4 ml-4">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="text-white/70 leading-relaxed pl-4 border-l-2 border-primary/30"
              dangerouslySetInnerHTML={{
                __html: item
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
                  .replace(/\*(.*?)\*/g, "<em>$1</em>"),
              }}
            />
          ))}
        </ul>
      );
      continue;
    } else if (line.startsWith("1. ") || /^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\. /, ""));
        i++;
      }
      elements.push(
        <ol key={key++} className="space-y-2 my-4 ml-4 list-decimal list-inside">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="text-white/70 leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: item
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
                  .replace(/\*(.*?)\*/g, "<em>$1</em>"),
              }}
            />
          ))}
        </ol>
      );
      continue;
    } else if (line.trim() === "") {
      // skip
    } else {
      elements.push(
        <p
          key={key++}
          className="text-white/70 leading-relaxed my-4"
          dangerouslySetInnerHTML={{
            __html: line
              .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
              .replace(/\*(.*?)\*/g, "<em>$1</em>"),
          }}
        />
      );
    }
    i++;
  }

  return elements;
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const currentIndex = blogPosts.findIndex((p) => p.slug === params.slug);
  const relatedPosts = blogPosts
    .filter((_, idx) => idx !== currentIndex)
    .slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: `https://www.flawlessbaliproposal.com${post.heroImage}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Flawless Proposal Bali",
      logo: {
        "@type": "ImageObject",
        url: "https://www.flawlessbaliproposal.com/images/logo-hires.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.flawlessbaliproposal.com/blog/${post.slug}`,
    },
  };

  return (
    <main className="bg-navy text-white min-h-screen">
      <Header />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Hero */}
      <section className="relative pt-24">
        <div className="aspect-[21/9] md:aspect-[3/1] relative">
          <Image
            src={post.heroImage}
            alt={post.heroAlt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/20" />
        </div>
      </section>

      {/* Article header */}
      <article className="relative -mt-24 md:-mt-32 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Link
              href="/blog"
              className="text-primary text-xs font-semibold tracking-widest uppercase hover:text-primary-light transition-colors"
            >
              Journal
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-white/40 text-xs">
              {post.tags[0]}
            </span>
          </div>

          <h1 className="font-playfair text-3xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 pb-8 mb-8 border-b border-white/10">
            <span className="text-white/50 text-sm">
              By {post.author}
            </span>
            <span className="text-white/30">·</span>
            <span className="text-white/50 text-sm">
              {formatDate(post.publishedAt)}
            </span>
            <span className="text-white/30">·</span>
            <span className="text-white/50 text-sm">
              {post.readTime} min read
            </span>
          </div>

          {/* Article content */}
          <div className="prose-custom">{renderMarkdown(post.content)}</div>

          {/* CTA within article */}
          <div className="my-16 p-8 rounded-2xl bg-navy-light/50 border border-white/10 text-center">
            <h3 className="font-playfair text-2xl mb-3">
              Book Your Free Consultation
            </h3>
            <p className="text-white/60 mb-6 max-w-md mx-auto">
              Tell us your vision. We'll design a proposal she'll remember
              forever.
            </p>
            <a
              href="https://wa.me/message/FEWKZ5ZBGMRCP1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-block"
            >
              Start Planning
            </a>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pb-8 border-b border-white/10">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full border border-white/10 text-white/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Related posts */}
      <section className="px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-playfair text-2xl mb-8">Continue Reading</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="group block"
              >
                <div className="relative rounded-xl overflow-hidden mb-3">
                  <div className="aspect-[16/9] relative">
                    <Image
                      src={related.heroImage}
                      alt={related.heroAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                    <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/10 transition-colors duration-300" />
                  </div>
                </div>
                <h3 className="font-playfair text-lg group-hover:text-primary transition-colors duration-300">
                  {related.title}
                </h3>
                <p className="text-white/50 text-sm mt-1">
                  {related.readTime} min read
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
