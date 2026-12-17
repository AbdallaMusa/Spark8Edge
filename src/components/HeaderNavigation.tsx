"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { navigationLinks, routes } from "@/config/site";

export function HeaderNavigation() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);
  const current = (href: string) => (pathname === href ? "page" : undefined);
  const items = navigationLinks.map(([label, href], i) =>
    <a key={href} href={href} aria-current={current(href)} style={{ "--i": i } as React.CSSProperties}>{label}</a>);

  return <>
    <nav className="nav" aria-label="Main navigation">{items}</nav>
    <a className="btn primary sm hd" href={routes.contact} aria-current={current(routes.contact)}>Contact us</a>
    <details className="mobile-menu" ref={menu} onKeyDown={(event) => {
      if (event.key === "Escape" && menu.current?.open) { menu.current.open = false; toggle.current?.focus(); }
    }}>
      <summary ref={toggle}>Menu</summary>
      <nav aria-label="Mobile navigation">{items}<a href={routes.contact} aria-current={current(routes.contact)} style={{ "--i": items.length } as React.CSSProperties}>Contact us</a></nav>
    </details>
  </>;
}
