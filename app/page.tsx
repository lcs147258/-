import Link from "next/link";
import { ArticleRow, TopicCard } from "@/components/cards";
import { DisclaimerPanel } from "@/components/disclaimer";
import { articles } from "@/lib/articles";
import { topics } from "@/lib/topics";

const contents = [
  {
    href: "/basics",
    num: "01",
    title: "什么是医美",
    note: "词义、边界，以及比例、轮廓、光影、动态这几个容易被说乱的词。",
  },
  {
    href: "/topics",
    num: "02",
    title: "项目常识",
    note: "玻尿酸、肉毒、光电、线雕、眼与鼻。同一套五个问题，方便对照。",
  },
  {
    href: "/articles",
    num: "03",
    title: "五篇短文",
    note: "承诺、恢复、自然、第一次咨询，以及怎样把不同项目分开看。",
  },
  {
    href: "/about",
    num: "04",
    title: "关于与声明",
    note: "这个站写给谁，故意不写什么，以及出现急症时该怎么做。",
  },
];

const limits = [
  {
    title: "不写做法",
    text: "没有步骤、剂量、注射位点、线材走向或设备参数。理解概念，不能拿去操作。",
  },
  {
    title: "不承诺效果",
    text: "没有前后对比，也不把一个人的恢复写成所有人的时间表。效果因人而异。",
  },
  {
    title: "不导流就诊",
    text: "没有预约、询价，也不根据症状匹配诊所。需要判断时，请面诊执业医师。",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">给想了解、还不想被推销的人</p>
          <h1>
            <span>把医美</span>
            <span>讲清楚。</span>
          </h1>
          <p className="lede">
            美学札记讨论玻尿酸、肉毒、光电、线雕，以及眼、鼻这类轮廓话题时，人们到底在说什么。它把风险和该问医师的问题写出来，不推销机构，也不把恐惧当成说服。
          </p>
        </div>
        <DisclaimerPanel />
        <div className="actions">
          <Link className="button" href="/basics">
            从美学基础读起
          </Link>
          <Link className="button button-ghost" href="/topics">
            浏览项目常识
          </Link>
        </div>
      </section>

      <section aria-labelledby="contents-title">
        <div className="section-head">
          <h2 id="contents-title">本册目录</h2>
        </div>
        <ol className="contents-list">
          {contents.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <span className="num">{item.num}</span>
                <span className="contents-title">{item.title}</span>
                <span className="contents-note">{item.note}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="topics-title">
        <div className="section-head">
          <h2 id="topics-title">六个常见话题</h2>
          <Link href="/topics">全部说明</Link>
        </div>
        <div className="card-grid">
          {topics.map((topic) => (
            <TopicCard key={topic.slug} topic={topic} />
          ))}
        </div>
      </section>

      <section aria-labelledby="articles-title">
        <div className="section-head">
          <h2 id="articles-title">短文</h2>
          <Link href="/articles">五篇全部</Link>
        </div>
        <div className="article-list">
          {articles.slice(0, 3).map((article, index) => (
            <ArticleRow key={article.slug} article={article} index={index + 1} />
          ))}
        </div>
      </section>

      <section aria-labelledby="limits-title">
        <div className="section-head">
          <h2 id="limits-title">本站不做什么</h2>
        </div>
        <div className="limit-grid">
          {limits.map((item) => (
            <article key={item.title} className="limit">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
