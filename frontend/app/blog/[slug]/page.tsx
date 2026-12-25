import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Article, BreadcrumbList, Graph } from "schema-dts";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blog";
import {
  getProductionSiteUrl,
  getWhatsAppOrderUrl,
  SITE_CONFIG,
} from "@/config/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return {
      title: `Article Not Found | ${SITE_CONFIG.brandName}`,
    };
  }

  const siteUrl = getProductionSiteUrl();

  return {
    title: `${post.title} | ${SITE_CONFIG.brandName}`,
    description: post.excerpt,
    ...(siteUrl
      ? {
          alternates: {
            canonical: `/blog/${post.slug}`,
          },
        }
      : {}),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      locale: SITE_CONFIG.locale,
      siteName: SITE_CONFIG.brandName,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const siteUrl = getProductionSiteUrl();
  const relatedPosts = BLOG_POSTS.filter(
    (other) => other.slug !== post.slug
  ).slice(0, 3);

  const articleSchema: Article = {
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    ...(siteUrl ? { mainEntityOfPage: `${siteUrl}/blog/${post.slug}` } : {}),
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      logo: {
        "@type": "ImageObject",
        url: siteUrl ? `${siteUrl}/logo.jpg` : "/logo.jpg",
      },
    },
  };

  const breadcrumbSchema: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        ...(siteUrl ? { item: `${siteUrl}/` } : {}),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        ...(siteUrl ? { item: `${siteUrl}/blog` } : {}),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        ...(siteUrl ? { item: `${siteUrl}/blog/${post.slug}` } : {}),
      },
    ],
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [articleSchema, breadcrumbSchema],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <article className="mx-auto max-w-4xl px-4">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-600"
          >
            <Link href="/" className="font-medium hover:text-[#B800B8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="font-medium hover:text-[#B800B8]">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0F2135] line-clamp-1">
              {post.title}
            </span>
          </nav>

          <div className="rounded-2xl border border-[#EAE2D3] bg-white p-6 shadow-xs sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{post.publishedDate}</span>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
              <span aria-hidden="true">•</span>
              <span className="font-bold text-[#B800B8]">{post.category}</span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F2135] sm:text-3xl">
              {post.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {post.excerpt}
            </p>

            <div className="mt-8 space-y-6 border-t border-slate-100 pt-7">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-lg font-extrabold text-[#0F2135]">
                    {section.heading}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE2D3] bg-[#FDFBF5] px-4 py-2.5 text-xs font-bold text-[#0F2135] transition hover:border-[#FD08FC]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Guides</span>
              </Link>

              <a
                href={getWhatsAppOrderUrl(post.title)}
                data-whatsapp-link=""
                data-whatsapp-text={`Hi Vape Shop Nagpur, I want to order: ${post.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FD08FC] px-5 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-[#ff3dff]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* More Guides */}
          <div className="mt-10">
            <h2 className="text-lg font-extrabold text-[#0F2135]">
              More Nagpur Vape Guides
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="rounded-xl border border-[#EAE2D3] bg-white p-4 transition hover:border-[#FD08FC]"
                >
                  <p className="text-[11px] font-bold text-[#B800B8]">
                    {rel.category}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F2135] line-clamp-2">
                    {rel.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
