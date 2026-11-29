import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/blocks";
import { adjacentArticle, articles, getArticle } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { site } from "@/lib/site";
import { getTopic } from "@/lib/topics";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "未找到" };
  return {
    title: article.title,
    description: article.dek,
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = article.topics
    .map((topicSlug) => getTopic(topicSlug))
    .filter((topic) => topic !== undefined);
  const { prev, next } = adjacentArticle(article.slug);

  return (
    <article className="essay">
      <header className="page-head">
        <p className="crumb">
          <Link href="/articles">短文</Link>
          <span aria-hidden="true"> / </span>
          {article.title}
        </p>
        <p className="eyebrow">短文</p>
        <h1>{article.title}</h1>
        <p className="dek">{article.dek}</p>
        <p className="meta" style={{ marginTop: "0.8rem" }}>
          {formatDate(article.date)} · 约 {article.minutes} 分钟
        </p>
        <p className="boundary">{site.boundary}</p>
      </header>

      {article.sections.map((section, index) => (
        <section key={section.id} id={section.id} className="entry-section">
          <h2>
            <span className="num">{String(index + 1).padStart(2, "0")} </span>
            {section.heading}
          </h2>
          <div className="entry-body">
            <Blocks blocks={section.blocks} />
          </div>
        </section>
      ))}

      <aside className="takeaway">
        <strong>读的时候可以记住</strong>
        <p>{article.takeaway}</p>
      </aside>

      {related.length > 0 ? (
        <section className="entry-section related">
          <h2>相关项目</h2>
          <ul>
            {related.map((topic) => (
              <li key={topic.slug}>
                <Link href={`/topics/${topic.slug}`}>{topic.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <nav className="pager" aria-label="其他短文">
        {prev ? (
          <Link href={`/articles/${prev.slug}`}>
            <small>上一篇</small>
            <strong>{prev.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="next" href={`/articles/${next.slug}`}>
            <small>下一篇</small>
            <strong>{next.title}</strong>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
