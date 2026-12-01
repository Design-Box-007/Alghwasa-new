import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/lib/data/products";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProductSingleClient } from "@/components/products/ProductSingleClient";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Al Ghwasa",
    };
  }

  return {
    title: `${product.name} (${product.model}) | ${product.brand} | Al Ghwasa`,
    description: product.overviewDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="w-full min-h-screen bg-white text-[#0F2E53] flex flex-col">
      <SiteHeader />
      <ProductSingleClient product={product} />
      <SiteFooter />
    </div>
  );
}
