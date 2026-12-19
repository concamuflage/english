import { blogSections, type Article } from "@/lib/content";

type ArticleCardProps = {
  article: Article;
};

/**
 * Displays a compact article preview for list views.
 *
 * Example: pass the `gre-sentence-equivalence-patterns` article to show its title, section, and summary.
 * Blog sections become clickable hashtags, e.g. #Entrepreneurship opens the business posts.
 * Each card preserves its language, e.g. a Chinese Kindle story is marked zh-CN in the combined listing.
 */
export function ArticleCard({ article }: ArticleCardProps) {
  const tag = blogSections.find((section) => section.label === article.section);
  return (
    <article className="article-card" lang={article.language}>
      <div className="article-meta">
        {tag ? <a className="blog-tag" href={tag.href}>#{tag.label}</a> : <span>{article.section}</span>}
        <span>{article.readingTime}</span>
      </div>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
      <a href={`/articles/${article.slug}`} aria-label={`Read ${article.title}`}>
        Read article
      </a>
    </article>
  );
}
