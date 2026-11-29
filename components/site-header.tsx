"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const links = [
  { href: "/basics", label: "美学基础" },
  { href: "/topics", label: "项目常识" },
  { href: "/articles", label: "文章" },
  { href: "/about", label: "关于与声明" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="mark">
          <strong>{site.name}</strong>
          <span>{site.kicker}</span>
        </Link>
        <nav className="nav" aria-label="主导航">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}>
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
