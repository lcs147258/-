import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-head">
      <p className="eyebrow">404</p>
      <h1>这一页不在目录里。</h1>
      <p className="dek">地址可能写错了。可以从首页或项目常识重新进入。</p>
      <div className="actions" style={{ marginTop: "1.25rem" }}>
        <Link className="button" href="/">
          回首页
        </Link>
        <Link className="button button-ghost" href="/topics">
          看项目常识
        </Link>
      </div>
    </div>
  );
}
