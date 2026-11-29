import type { Metadata } from "next";
import { ArticleRow } from "@/components/cards";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "短文",
  description: "五篇使用同一结构的医美科普短文：承诺、恢复、自然、咨询，以及如何把不同项目分开看。",
};

export default function ArticlesPage() {
  return (
    <article>
      <header className="page-head">
        <p className="eyebrow">阅读</p>
        <h1>短文</h1>
        <p className="dek">
          五篇使用同一模板的科普：导语、分节说明，以及一段读完可以记住的边界。它们不是病例，不是方案，也不提供做法。
        </p>
      </header>
      <div className="article-list">
        {articles.map((article, index) => (
          <ArticleRow key={article.slug} article={article} index={index + 1} />
        ))}
      </div>
    </article>
  );
}
