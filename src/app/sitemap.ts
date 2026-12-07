import { MetadataRoute } from "next";
import { BRANDS } from "@/lib/data/brands";
import { BLOGS } from "@/lib/data/blogs";
import { PRODUCTS } from "@/lib/data/products";
import { GASTEC_CATEGORIES } from "@/lib/data/gastec-products";
import { GASTEC_COUNTRIES } from "@/lib/data/gastec-countries";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ghwasa.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: "2026-11-18",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: "2026-11-18",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/industries`,
      lastModified: "2026-11-18",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blogs`,
      lastModified: "2026-11-18",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/experience-centre`,
      lastModified: "2026-11-18",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: "2026-11-27",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/detection-table`,
      lastModified: "2026-12-05",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/gastec-products`,
      lastModified: "2026-12-07",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/products`,
      lastModified: "2026-12-07",
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const brandRoutes: MetadataRoute.Sitemap = BRANDS.map((brand) => ({
    url: `${siteUrl}/brands/${brand.slug}`,
    lastModified: "2026-11-18",
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOGS.map((blog) => ({
    url: `${siteUrl}/blogs/${blog.slug}`,
    lastModified: "2026-11-18",
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${siteUrl}/products/${product.slug}`,
    lastModified: "2026-12-01",
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const gastecCategoryRoutes: MetadataRoute.Sitemap = GASTEC_CATEGORIES.map((cat) => ({
    url: `${siteUrl}/gastec-products/${cat.slug}`,
    lastModified: "2026-12-07",
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const gastecCountryRoutes: MetadataRoute.Sitemap = GASTEC_COUNTRIES.map((c) => ({
    url: `${siteUrl}/${c.slug}`,
    lastModified: "2026-12-07",
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...brandRoutes,
    ...gastecCategoryRoutes,
    ...gastecCountryRoutes,
    ...productRoutes,
    ...blogRoutes,
  ];
}
