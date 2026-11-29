import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/basics", label: "美学基础" },
  { href: "/topics", label: "项目常识" },
  { href: "/articles", label: "文章" },
  { href: "/about", label: "关于与声明" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-name">{site.name}</p>
          <p className="footer-kicker">第一版 · 二〇二六年</p>
          <p className="meta">给普通读者的医美常识。</p>
        </div>
        <div>
          <p className="footer-label">声明</p>
          <p className="footer-disclaimer">{site.disclaimer}</p>
        </div>
        <nav className="footer-nav" aria-label="页脚">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
