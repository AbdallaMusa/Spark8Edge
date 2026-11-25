"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { navigationLinks, routes } from "@/config/site";

export function HeaderNavigation() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);
  const items = navigationLinks.map(([label, href]) => (
    <Link key={href} href={href} prefetch={false} aria-current={pathname === href ? "page" : undefined}
      onClick={() => { if (menu.current?.open) menu.current.open = false; }}>{label}</Link>
  ));

  const contact = <Link className="button" href={routes.contact} prefetch={false}
    aria-current={pathname === routes.contact ? "page" : undefined}
    onClick={() => { if (menu.current?.open) menu.current.open = false; }}>Contact</Link>;

  return <>
    <nav className="desktop-nav" aria-label="Main navigation">{items}</nav>
    <div className="desktop-contact">{contact}</div>
    <details className="mobile-menu" ref={menu} onBlur={(event) => {
      if (menu.current?.open && !event.currentTarget.contains(event.relatedTarget)) menu.current.open = false;
    }} onKeyDown={(event) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        toggle.current?.focus();
      }
    }}>
      <summary ref={toggle}>Menu <span className="menu-glyph" aria-hidden="true"><i/><i/></span></summary>
      <nav aria-label="Mobile navigation">{items}{contact}</nav>
    </details>
  </>;
}
