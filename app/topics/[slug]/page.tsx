import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Paragraphs } from "@/components/blocks";
import { articlesForTopic } from "@/lib/articles";
import { site } from "@/lib/site";
import { adjacentTopic, getTopic, topics } from "@/lib/topics";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return { title: "未找到" };
  return {
    title: topic.title,
    description: topic.summary,
  };
}

const fields = [
  {
    key: "what",
    title: "它是什么",
    lead: "用日常语言说明这个话题在指什么。",
  },
  {
    key: "consideredFor",
    title: "谁会来问",
    lead: "有时会被拿来和医师讨论的情形。不是适合人群广告，也不能用来对号入座。",
  },
  {
    key: "recovery",
    title: "恢复大概怎样",
    lead: "只谈量级。别人的天数不能当作你的日历。",
  },
  {
    key: "risks",
    title: "主要风险",
    lead: "写出需要认真听医师解释的问题。不用恐吓代替说明，也不用“很轻松”把风险盖掉。",
  },
] as const;

export default async function TopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const related = articlesForTopic(topic.slug);
  const { prev, next } = adjacentTopic(topic.slug);

  return (
    <article className="handbook">
      <header className="page-head">
        <p className="crumb">
          <Link href="/topics">项目常识</Link>
          <span aria-hidden="true"> / </span>
          {topic.title}
        </p>
        <p className="eyebrow">{topic.category}</p>
        <h1>{topic.title}</h1>
        <p className="dek">{topic.summary}</p>
        <p className="boundary">{site.boundary}</p>
      </header>

      {fields.map((field) => (
        <section key={field.key} className="entry-section" aria-labelledby={`${topic.slug}-${field.key}`}>
          <h2 id={`${topic.slug}-${field.key}`}>{field.title}</h2>
          <div className="entry-body">
            <p className="entry-kicker">{field.lead}</p>
            <Paragraphs items={topic[field.key]} />
          </div>
        </section>
      ))}

      <section className="entry-section" aria-labelledby={`${topic.slug}-questions`}>
        <h2 id={`${topic.slug}-questions`}>可以问医师</h2>
        <div className="entry-body">
          <p className="entry-kicker">带着去谈话。不是自测表，也不能代替面诊。</p>
          <ol className="questions">
            {topic.questions.map((question, index) => (
              <li key={question}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{question}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="entry-section related">
          <h2>相关短文</h2>
          <ul>
            {related.map((article) => (
              <li key={article.slug}>
                <Link href={`/articles/${article.slug}`}>{article.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <nav className="pager" aria-label="其他项目">
        {prev ? (
          <Link href={`/topics/${prev.slug}`}>
            <small>上一则</small>
            <strong>{prev.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="next" href={`/topics/${next.slug}`}>
            <small>下一则</small>
            <strong>{next.title}</strong>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
