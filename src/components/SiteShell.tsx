import { contactHref, email } from "@/config/contact.mjs";
import { routes, serviceLinks } from "@/config/site";
import { HeaderNavigation } from "./HeaderNavigation";

export function SiteHeader() {
  return <><a href="#main" className="skip">Skip to content</a><header className="top"><div className="wrap">
    <a className="logo" href={routes.home} aria-label="Spark8Edge home" title="Go to home page">
      <span className="slot" aria-hidden="true"><span className="wordmark-left">Spark</span></span>
      <span className="wordmark-eight" aria-hidden="true">8</span>
      <span className="slot" aria-hidden="true"><span className="wordmark-right">Edge</span></span>
    </a>
    <HeaderNavigation />
  </div></header></>;
}

export function SiteFooter() {
  return <footer className="foot"><div className="wrap">
    <div className="cols">
      <div><a className="logo" href={routes.home} aria-label="Spark8Edge home"><span>Spark</span><span className="wordmark-eight">8</span><span>Edge</span></a>
        <p style={{ marginTop: 12, maxWidth: "22rem" }}>Practical creative training and project talent in Nairobi, Kenya.</p></div>
      <nav aria-label="Services"><h2>Services</h2>{serviceLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <nav aria-label="Company"><h2>Company</h2><a href={routes.home}>Home</a><a href={routes.about}>About</a><a href={routes.brief}>Project brief guide</a><a href={routes.map}>Site map</a></nav>
      <div><h2>Contact</h2><a href={routes.contact}>Contact us</a><a href={contactHref("general")}>WhatsApp</a><a href={`mailto:${email}`}>{email}</a><p>Nairobi, Kenya</p></div>
    </div>
    <div className="base"><span>© {new Date().getFullYear()} Spark8Edge</span><span>Photos from Pexels, used for illustration only</span></div>
  </div></footer>;
}
