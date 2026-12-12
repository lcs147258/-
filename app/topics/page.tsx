import type { Metadata } from "next";
import { TopicCard } from "@/components/cards";
import { getTopic, topicGroups } from "@/lib/topics";

export const metadata: Metadata = {
  title: "项目常识",
  description:
    "玻尿酸、肉毒杆菌素、光电、线雕，以及眼、鼻轮廓。每则都说明它是什么、谁有时会来问、恢复量级、主要风险和可以问医师的问题。",
};

export default function TopicsPage() {
  return (
    <article>
      <header className="page-head">
        <p className="eyebrow">目录</p>
        <h1>项目常识</h1>
        <p className="dek">
          六个常见话题，用同一套问题来写：它是什么，有时谁会来问，恢复大概是什么量级，主要风险，以及见执业医师时可以问什么。眼、鼻等轮廓项目只停在这个层面，不谈做法。
        </p>
      </header>
      {topicGroups.map((group) => (
        <section key={group.title} className="group" aria-labelledby={group.title}>
          <h2 id={group.title}>{group.title}</h2>
          <p className="note">{group.note}</p>
          <div className="card-grid">
            {group.slugs.map((slug) => {
              const topic = getTopic(slug);
              return topic ? <TopicCard key={slug} topic={topic} /> : null;
            })}
          </div>
        </section>
      ))}
    </article>
  );
}
