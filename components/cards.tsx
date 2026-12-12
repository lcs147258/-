import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Article, Topic } from "@/lib/types";

export function TopicCard({ topic }: { topic: Topic }) {
  return (
    <Link className="card" href={`/topics/${topic.slug}`}>
      <span className="eyebrow">{topic.category}</span>
      <h3>{topic.title}</h3>
      <p>{topic.summary}</p>
      <span className="more">阅读</span>
    </Link>
  );
}

export function ArticleRow({ article, index }: { article: Article; index: number }) {
  return (
    <Link className="article-row" href={`/articles/${article.slug}`}>
      <span className="num">{String(index).padStart(2, "0")}</span>
      <span className="article-copy">
        <strong>{article.title}</strong>
        <em>{article.dek}</em>
      </span>
      <span className="meta">
        {formatDate(article.date)} · 约 {article.minutes} 分钟
      </span>
    </Link>
  );
}
