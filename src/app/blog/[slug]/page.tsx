/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { sanityClient, urlFor } from "@/lib/sanity";
import Link from "next/link";
import "../blog.css";

function formatDate(iso: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function categoryBadge(cat: any) {
  const color = cat?.color || "#A3332D";
  const label = cat?.title || "General";
  return (
    <span className="cat-badge" style={{ background: color }}>
      {label}
    </span>
  );
}

// Custom portable text renderer since npm install is failing
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function PortableText({ blocks }: { blocks: any[] }) {
  if (!blocks || !Array.isArray(blocks)) return null;

  return blocks.map((block, idx) => {
    if (block._type === "image") {
      let url = "";
      if (block.asset?.url) {
        url = block.asset.url;
      } else if (block.asset?._ref) {
        try {
          url = urlFor(block).width(900).url();
        } catch (e) {
          console.error(e);
        }
      }
      if (!url) return null;

      return (
        <figure className="post-img" key={idx}>
          <img src={url} alt={block.alt || ""} loading="lazy" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    }
    
    if (block._type !== "block") return null;

    const Tag =
      {
        normal: "p",
        h2: "h2",
        h3: "h3",
        blockquote: "blockquote",
      }[block.style as string] || "p";

    return (
      <Tag key={idx}>
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {(block.children || []).map((span: any, sIdx: number) => {
          let text: React.ReactNode = span.text || "";
          if (span.marks?.includes("strong")) text = <strong key={sIdx}>{text}</strong>;
          else if (span.marks?.includes("em")) text = <em key={sIdx}>{text}</em>;
          else if (span.marks?.includes("underline")) text = <u key={sIdx}>{text}</u>;
          else text = <span key={sIdx}>{text}</span>;
          return text;
        })}
      </Tag>
    );
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0] { title, excerpt }`,
    { slug }
  );

  return {
    title: `${post?.title || "Blog"} | Sri Sai Inter College`,
    description: post?.excerpt || "Read more on Student Diaries",
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await sanityClient.fetch(
    `
    *[_type == "post" && slug.current == $slug][0] {
      title,
      "slug": slug.current,
      publishedAt,
      excerpt,
      author,
      readTime,
      body,
      mainImage,
      "category": category->{ title, "slug": slug.current, color }
    }
  `,
    { slug }
  );

  if (!post) {
    return (
      <SiteShell>
        <div style={{ textAlign: "center", padding: "100px 20px" }}>
          <h2>Post not found</h2>
        </div>
      </SiteShell>
    );
  }

  let related = [];
  if (post.category?.slug) {
    related = await sanityClient.fetch(
      `
      *[_type == "post" && category->slug.current == $categorySlug && slug.current != $slug] | order(publishedAt desc) [0...3] {
        title,
        "slug": slug.current,
        publishedAt,
        excerpt,
        mainImage,
        "category": category->{ title, "slug": slug.current, color }
      }
    `,
      { categorySlug: post.category.slug, slug }
    );
  }

  return (
    <SiteShell>
      <div
        className="post-hero"
        style={{
          backgroundImage: post.mainImage
            ? `url('${urlFor(post.mainImage).width(1400).url()}')`
            : "none",
        }}
      >
        <div className="post-hero-overlay"></div>
        <div className="post-hero-content container">
          {categoryBadge(post.category)}
          <h1>{post.title}</h1>
          <div className="post-hero-meta">
            <span>
              <i className="fas fa-user-circle"></i>{" "}
              {post.author || "Student Contributor"}
            </span>
            <span>
              <i className="fas fa-calendar-alt"></i>{" "}
              {formatDate(post.publishedAt)}
            </span>
            {post.readTime && (
              <span>
                <i className="fas fa-clock"></i> {post.readTime} min read
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="post-body container">
        <article className="post-article">
          {post.body ? (
            <PortableText blocks={post.body} />
          ) : (
            <p>No content available.</p>
          )}
        </article>
      </div>

      {related.length > 0 && (
        <div id="related-posts">
          <div className="container">
            <div className="related-header">
              <span className="section-label">Keep Reading</span>
              <h2 className="section-title">
                Related <span>Stories</span>
              </h2>
            </div>
            <div className="related-grid">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {related.map((rel: any) => (
                <Link
                  href={`/blog/${rel.slug}`}
                  key={rel.slug}
                  className="blog-card visible"
                >
                  <div className="card-img-wrap">
                    {rel.mainImage && (
                      <img
                        src={urlFor(rel.mainImage).width(600).url()}
                        alt={rel.title}
                        loading="lazy"
                      />
                    )}
                  </div>
                  <div className="card-body">
                    <div className="card-meta">
                      {categoryBadge(rel.category)}
                      <span className="card-date">
                        <i className="fas fa-calendar-alt"></i>{" "}
                        {formatDate(rel.publishedAt)}
                      </span>
                    </div>
                    <h3 className="card-title">{rel.title}</h3>
                    <p className="card-excerpt">{rel.excerpt || ""}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
