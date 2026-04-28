import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { sanityClient } from "@/lib/sanity";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Student Diaries | Sri Sai Inter College",
};

export default async function BlogPage() {
  const posts = await sanityClient.fetch(`
    *[_type == "post"] | order(publishedAt desc) {
      title,
      "slug": slug.current,
      publishedAt,
      excerpt,
      author,
      readTime,
      featured,
      mainImage,
      "category": category->{ title, "slug": slug.current, color }
    }
  `);

  const categories = await sanityClient.fetch(`
    *[_type == "category"] | order(title asc) {
      title,
      "slug": slug.current
    }
  `);

  return (
    <SiteShell>
      <BlogClient initialPosts={posts} categories={categories} />
    </SiteShell>
  );
}
