/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import { urlFor } from "@/lib/sanity";
import "./blog.css";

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

export default function BlogClient({
  initialPosts,
  categories,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialPosts: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  categories: any[];
}) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPosts = initialPosts.filter((post) => {
    if (activeFilter === "all") return true;
    return post.category?.slug === activeFilter;
  });

  const featuredPost = filteredPosts.find((p) => p.featured) || filteredPosts[0];
  const gridPosts = filteredPosts.filter((p) => p.slug !== featuredPost?.slug).slice(0, 9);

  return (
    <>
      <section className="blog-hero">
        <div className="container">
          <div className="hero-label">✦ Campus Blog</div>
          <h1>
            Student <span>Diaries</span>
          </h1>
          <p>
            Stories, insights, and authentic voices straight from our campus community — written by students, for students.
          </p>
        </div>
      </section>

      <div className="filter-bar">
        <div className="container" id="filter-btns" style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <button
            className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
            onClick={() => setActiveFilter("all")}
          >
            All Posts
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              className={`filter-btn ${activeFilter === cat.slug ? "active" : ""}`}
              onClick={() => setActiveFilter(cat.slug)}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      <main className="blog-main">
        <div className="container">
          {filteredPosts.length === 0 ? (
            <div id="empty-state" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "60px 20px", textAlign: "center" }}>
              <i className="fas fa-book-open" style={{ fontSize: 48, color: "#ddd", marginBottom: 16 }}></i>
              <p style={{ color: "#999", fontSize: 16 }}>No posts found in this category.</p>
            </div>
          ) : (
            <>
              {featuredPost && (
                <div id="featured-wrap">
                  <Link href={`/blog/${featuredPost.slug}`} className="featured-card" role="button" tabIndex={0}>
                    <div className="featured-img">
                      {featuredPost.mainImage && (
                        <img src={urlFor(featuredPost.mainImage).width(1200).url()} alt={featuredPost.title} />
                      )}
                      <div className="featured-overlay"></div>
                    </div>
                    <div className="featured-content">
                      <div className="featured-meta">
                        <span className="featured-tag">✦ Featured Story</span>
                        {categoryBadge(featuredPost.category)}
                      </div>
                      <h2 className="featured-title">{featuredPost.title}</h2>
                      <p className="featured-excerpt">{featuredPost.excerpt || ""}</p>
                      <div className="featured-footer">
                        <span>
                          <i className="fas fa-user-circle"></i> {featuredPost.author || "Student Contributor"}
                        </span>
                        <span>
                          <i className="fas fa-calendar-alt"></i> {formatDate(featuredPost.publishedAt)}
                        </span>
                        {featuredPost.readTime && (
                          <span>
                            <i className="fas fa-clock"></i> {featuredPost.readTime} min
                          </span>
                        )}
                        <span className="read-btn">
                          Read Story <i className="fas fa-arrow-right"></i>
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              )}

              {gridPosts.length > 0 && (
                <>
                  <div className="grid-section-header" id="grid-header" style={{ display: "flex" }}>
                    <h2>
                      Latest <span>Stories</span>
                    </h2>
                  </div>

                  <div id="posts-grid">
                    {gridPosts.map((post) => (
                      <Link href={`/blog/${post.slug}`} key={post.slug} className="blog-card visible">
                        <div className="card-img-wrap">
                          {post.mainImage && (
                            <img src={urlFor(post.mainImage).width(600).url()} alt={post.title} loading="lazy" />
                          )}
                        </div>
                        <div className="card-body">
                          <div className="card-meta">
                            {categoryBadge(post.category)}
                            <span className="card-date">
                              <i className="fas fa-calendar-alt"></i> {formatDate(post.publishedAt)}
                            </span>
                          </div>
                          <h3 className="card-title">{post.title}</h3>
                          <p className="card-excerpt">{post.excerpt || ""}</p>
                          <div className="card-footer">
                            <span className="card-author">
                              <i className="fas fa-user-circle"></i> {post.author || "Student Contributor"}
                            </span>
                            {post.readTime && (
                              <span className="read-time">
                                <i className="fas fa-clock"></i> {post.readTime} min read
                              </span>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </main>
    </>
  );
}
