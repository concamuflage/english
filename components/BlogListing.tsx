import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { articles, blogSections } from "@/lib/content";

type BlogSection = typeof blogSections[number]["label"];

/** Lists merged posts with original-section hashtags; e.g. #Entrepreneurship filters to business posts. */
export function BlogListing({ section }: { section?: BlogSection }) {
  const posts = articles.filter((article) =>
    blogSections.some((tag) => tag.label === article.section) && (!section || article.section === section)
  );

  return (
    <main className="section-band empty-page">
      <h1 className="section-page-title">Blog</h1>
      <nav className="blog-filters" aria-label="Blog tags">
        <Link href="/blog" className="blog-tag" aria-current={!section ? "page" : undefined}>All posts</Link>
        {blogSections.map((tag) => (
          <Link key={tag.label} href={tag.href} className="blog-tag" aria-current={section === tag.label ? "page" : undefined}>
            #{tag.label}
          </Link>
        ))}
      </nav>
      <div className="article-grid">
        {posts.map((article) => <ArticleCard key={article.slug} article={article} />)}
      </div>
    </main>
  );
}
