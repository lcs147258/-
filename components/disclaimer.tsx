import Link from "next/link";
import { site } from "@/lib/site";

export function DisclaimerBar() {
  return (
    <div className="disclaimer-bar" role="note">
      <div className="wrap">
        <p>
          <strong>仅供科普，不是医疗建议。</strong>
          效果因人而异，请面诊执业医师。本站不写做法，也不提供预约。
        </p>
      </div>
    </div>
  );
}

export function DisclaimerPanel({ showLink = true }: { showLink?: boolean }) {
  return (
    <aside className="disclaimer-panel" role="note" aria-label="科普声明">
      <h2>科普声明</h2>
      <p>{site.disclaimer}</p>
      {showLink ? <Link href="/about">阅读完整的关于与声明</Link> : null}
    </aside>
  );
}
