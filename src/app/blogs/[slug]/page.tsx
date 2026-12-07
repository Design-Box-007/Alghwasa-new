import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BLOGS, getBlogBySlug, type BlogBlock } from "@/lib/data/blogs";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return BLOGS.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Article Not Found | Al Ghwasa",
    };
  }

  return {
    title: `${blog.title} | Al Ghwasa`,
    description: blog.excerpt,
  };
}

type RenderGroup =
  | { type: "list"; items: string[] }
  | { type: "block"; block: BlogBlock };

function groupBlocks(blocks: BlogBlock[]): RenderGroup[] {
  const groups: RenderGroup[] = [];
  let currentList: string[] = [];

  for (const b of blocks) {
    if (b.tag === "li") {
      currentList.push(b.text);
    } else {
      if (currentList.length > 0) {
        groups.push({ type: "list", items: currentList });
        currentList = [];
      }
      groups.push({ type: "block", block: b });
    }
  }
  if (currentList.length > 0) {
    groups.push({ type: "list", items: currentList });
  }
  return groups;
}

export default async function BlogDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const blocks: BlogBlock[] =
    blog.blocks && blog.blocks.length > 0
      ? blog.blocks
      : blog.content.map((text) => ({ tag: "p" as const, text }));

  const grouped = groupBlocks(blocks);
  const relatedBlogs = BLOGS.filter((b) => b.slug !== blog.slug).slice(0, 3);

  return (
    <div className="w-full min-h-screen bg-white text-[#0F2E53] flex flex-col">
      <SiteHeader />

      <main className="w-full flex-1 bg-white pt-10 sm:pt-14 pb-16 md:pb-24 text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 text-left">
          {/* Back Link */}
          <div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#0F2E53] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Articles</span>
            </Link>
          </div>

          {/* Centered Animated Header */}
          <header className="flex w-full flex-col items-center text-center space-y-6 max-w-4xl mx-auto">
            <RevealAnimation direction="right" backgroundClass="bg-white">
              <div className="flex items-center justify-center gap-3 text-xs sm:text-sm text-gray-500">
                <span className="font-semibold text-[#0F2E53] uppercase tracking-wider">
                  {blog.category}
                </span>
                <span>•</span>
                <span className="text-gray-500">{blog.date}</span>
              </div>
            </RevealAnimation>

            <RevealAnimation direction="right" backgroundClass="bg-white">
              <h1 className="font-normal text-[28px] md:text-[30px] lg:text-[48px] leading-[1.3] text-[#0F2E53] max-w-3xl mx-auto text-center">
                {blog.title}
              </h1>
            </RevealAnimation>

            <RevealAnimation direction="right" backgroundClass="bg-white">
              <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                {blog.excerpt}
              </p>
            </RevealAnimation>

            <div className="w-full mt-4 pt-2">
              <RevealAnimation direction="bottom" backgroundClass="bg-white">
                <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
                  <Image
                    src={blog.imageUrl || "/images/industrial-facility-clean.jpg"}
                    alt={blog.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 896px"
                    className="rounded-2xl object-cover w-full h-full"
                  />
                </div>
              </RevealAnimation>
            </div>
          </header>

          {/* Article Body */}
          <article className="mt-8 pt-4 text-left space-y-5">
            {grouped.map((g, idx) => {
              if (g.type === "list") {
                return (
                  <ul
                    key={idx}
                    className="list-disc pl-6 space-y-2 text-gray-700 text-[15px] sm:text-base leading-relaxed"
                  >
                    {g.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                );
              }

              const { tag, text } = g.block;
              if (tag === "h2") {
                return (
                  <h2
                    key={idx}
                    className="text-2xl sm:text-3xl font-semibold text-[#0F2E53] pt-4 leading-snug"
                  >
                    {text}
                  </h2>
                );
              }
              if (tag === "h3") {
                return (
                  <h3
                    key={idx}
                    className="text-lg sm:text-xl font-semibold text-[#0F2E53] pt-2 leading-snug"
                  >
                    {text}
                  </h3>
                );
              }
              return (
                <p
                  key={idx}
                  className="text-gray-700 text-[15px] sm:text-base leading-relaxed"
                >
                  {text}
                </p>
              );
            })}
          </article>

          {/* Article CTA */}
          <div className="mt-10 rounded-2xl bg-[#0F2E53] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-md">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-semibold">
                Looking for reliable gas detection equipment?
              </h2>
              <p className="text-sm text-blue-100/85 leading-relaxed">
                Contact Al Ghwasa to discuss your gas monitoring requirements and get expert recommendations.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#0F2E53] px-6 py-2.5 text-sm font-semibold hover:bg-slate-100 transition-colors shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Related Articles */}
          {relatedBlogs.length > 0 && (
            <section className="pt-10 border-t border-slate-200 space-y-6">
              <h2 className="text-xl sm:text-2xl font-semibold text-[#0F2E53]">
                More Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedBlogs.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blogs/${rel.slug}`}
                    className="group flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-gray-100">
                      <Image
                        src={rel.imageUrl || "/images/industrial-facility-clean.jpg"}
                        alt={rel.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="pt-3 space-y-1.5">
                      <span className="inline-block px-2 py-0.5 bg-gray-100 text-[#0F2E53] text-[11px] font-medium rounded">
                        {rel.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#0F2E53] line-clamp-2 group-hover:text-[#143c66]">
                        {rel.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
