import type { Metadata } from "next";
import Link from "next/link";
import { Blocks } from "@/components/blocks";
import { basics } from "@/lib/basics";

export const metadata: Metadata = {
  title: basics.title,
  description: basics.dek,
};

export default function BasicsPage() {
  return (
    <article>
      <header className="page-head">
        <p className="eyebrow">美学基础</p>
        <h1>{basics.title}</h1>
        <p className="dek">{basics.dek}</p>
        <nav className="local-toc" aria-label="本页目录">
          {basics.sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.heading}
            </a>
          ))}
        </nav>
      </header>
      <div className="essay">
        {basics.sections.map((section) => (
          <section key={section.id} id={section.id} className="entry-section">
            <h2>{section.heading}</h2>
            <div className="entry-body">
              <Blocks blocks={section.blocks} />
            </div>
          </section>
        ))}
      </div>
      <div className="actions" style={{ marginTop: "1.5rem" }}>
        <Link className="button" href="/topics">
          继续看项目常识
        </Link>
        <Link className="button button-ghost" href="/articles/where-change-happens">
          先把问题分成几类
        </Link>
      </div>
    </article>
  );
}
