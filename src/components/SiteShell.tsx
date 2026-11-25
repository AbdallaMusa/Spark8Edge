import Link from "next/link";
import ContactLink from "./ContactLink";
import { displayPhone, email } from "@/config/contact.mjs";
import { navigationLinks, routes } from "@/config/site";
import { HeaderNavigation } from "./HeaderNavigation";

export function SiteHeader() {
  return <><a href="#main" className="skip">Skip to content</a><header className="header"><div className="wrap header-inner">
    <Link prefetch={false} className="wordmark wordmark-reveal" href={routes.home} aria-label="Spark8Edge home">
      <span className="wordmark-slot" aria-hidden="true"><span className="wordmark-left">Spark</span></span>
      <span className="wordmark-eight" aria-hidden="true">8</span>
      <span className="wordmark-slot" aria-hidden="true"><span className="wordmark-right">Edge</span></span>
    </Link>
    <HeaderNavigation />
  </div></header></>;
}

export function SiteFooter() {
  return <footer className="footer"><div className="wrap footer-grid">
    <div><Link prefetch={false} className="wordmark" href={routes.home}>Spark<span>8</span>Edge</Link><p>Creative training and project support.<br />Nairobi, Kenya.</p></div>
    <nav aria-label="Explore"><h2>Explore</h2>{navigationLinks.map(([label, href]) => <Link key={href} href={href} prefetch={false}>{label}</Link>)}</nav>
    <nav aria-label="Resources"><h2>Resources</h2><Link href={routes.brief} prefetch={false}>Project brief guide</Link><Link href={routes.map} prefetch={false}>Site map</Link></nav>
    <div><h2>Get in touch</h2><Link href={routes.contact} prefetch={false}>Contact Spark8Edge</Link><ContactLink intent="general" quiet>WhatsApp {displayPhone}</ContactLink><a href={`mailto:${email}`}>{email}</a></div>
  </div></footer>;
}
