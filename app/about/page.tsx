import type { Metadata } from "next";
import { DisclaimerPanel } from "@/components/disclaimer";
import { emergencyNote, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "关于与声明",
  description: site.disclaimer,
};

export default function AboutPage() {
  return (
    <article className="handbook">
      <header className="page-head">
        <p className="eyebrow">关于与声明</p>
        <h1>我们只做科普</h1>
        <p className="dek">
          美学札记不是诊所，也不是医美导航。它为一件事存在：把常见话题讲得慢一点、清楚一点。
        </p>
      </header>

      <section className="entry-section">
        <h2>写给谁</h2>
        <div className="entry-body">
          <p>
            写给想了解玻尿酸、肉毒杆菌素、光电、线雕，以及眼、鼻等轮廓项目的普通读者。你可能还在犹豫，也可能只是想看懂别人在说什么。两种情况都适合停留。这里不回答“帮我选一家医院”。
          </p>
          <p>
            语气尽量平静。我们会写出风险的性质，但不用恐吓推动任何决定，也不用“很轻松”把风险盖掉。不做，常常是合理的选项。
          </p>
        </div>
      </section>

      <section className="entry-section">
        <h2>一篇项目怎样组织</h2>
        <div className="entry-body">
          <p>每一则项目都回答同样五件事，方便对照，也避免把不同项目说成同一件事。</p>
          <ul>
            <li>用平常的话，它是什么。</li>
            <li>什么样的人有时会拿它和医师讨论。这不是适合人群。</li>
            <li>恢复大体是什么量级，而不是一张人人可用的日历。</li>
            <li>主要风险是什么。</li>
            <li>见执业医师时可以问什么。</li>
          </ul>
        </div>
      </section>

      <section className="entry-section">
        <h2>故意不写的</h2>
        <div className="entry-body">
          <p>
            操作步骤、药品剂量、注射位点或定点图、线材如何布置、设备的能量设置、配制方式，以及其他可以被照着做的细节。也不放前后对比照片，避免用个例暗示普遍效果。
          </p>
          <p>
            没有在线预约、价格咨询、症状问卷或诊所推荐。这些边界是编辑决定。需要个体判断时，请到正规医疗机构面诊，而不是在网页上完成。
          </p>
        </div>
      </section>

      <section className="entry-section">
        <h2>文章从哪里来</h2>
        <div className="entry-body">
          <p>
            短文是为本站撰写的原创科普，不是对某篇论文或某位医师意见的转载，也没有经过医疗审订。它们是对公开、常见的医学常识所作的通俗整理，会有简化。法规、产品注册和诊疗常规都会更新。
          </p>
          <p>若文字和你的医师或产品说明书不一致，以医师的面诊和正式说明书为准。</p>
        </div>
      </section>

      <section className="entry-section">
        <h2>资质要自己核对</h2>
        <div className="entry-body">
          <p>
            在中国大陆，医疗机构、医师执业，以及药品和医疗器械，各有管理制度。本站无法替你核验任何一家机构或任何一支产品。面诊时可以请对方说明可核对的资质与注册信息。
          </p>
        </div>
      </section>

      <section className="entry-section">
        <h2>声明</h2>
        <div className="entry-body">
          <DisclaimerPanel showLink={false} />
        </div>
      </section>

      <section className="emergency">
        <h2>如果出现急症</h2>
        <p>{emergencyNote}</p>
      </section>

      <p className="meta" style={{ marginTop: "1.5rem" }}>
        第一版 · 2026年11月
      </p>
    </article>
  );
}
