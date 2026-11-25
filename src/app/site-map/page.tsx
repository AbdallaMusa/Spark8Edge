import Link from "next/link";
import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = {
  ...pageMetadata(routes.map, "Site Map", "Browse Spark8Edge’s training, project talent, partnerships, and resources."),
  robots: { index: false, follow: process.env.VERCEL_ENV !== "preview" },
};

const groups = [
  { title: "Learn, hire or collaborate", pages: [
    { title: "Training", href: routes.training, detail: "See what to ask about the programme, dates and requirements." },
    { title: "Find talent", href: routes.talent, detail: "Find out how to brief a project and discuss a possible fit." },
    { title: "Partnerships", href: routes.partnerships, detail: "Explore ways to host, bring a project or mentor." },
  ] },
  { title: "About and contact", pages: [
    { title: "Home", href: routes.home, detail: "Choose the path that fits why you’re here." },
    { title: "About Spark8Edge", href: routes.about, detail: "Read about why Spark8Edge exists and what we’re building." },
    { title: "Contact", href: routes.contact, detail: "Choose a WhatsApp enquiry, email or call." },
  ] },
  { title: "Resource for organisations", pages: [
    { title: "Creative project brief guide", href: routes.brief, detail: "Read the guide and download a plain-text brief template." },
  ] },
];

export default function SiteMap() {
  return <>
    <section className="utility-front" aria-labelledby="map-title"><div className="wrap utility-hero"><h1 id="map-title">Site map</h1></div></section>
    {groups.map(({ title, pages }, index) => <section key={title} className="wrap sitemap-group" aria-labelledby={`sitemap-group-${index}`}>
      <h2 id={`sitemap-group-${index}`}>{title}</h2><ul>{pages.map(({ title, href, detail }) => <li key={href}><Link className="text-link" href={href} prefetch={false}>{title}</Link><p>{detail}</p></li>)}</ul>
    </section>)}
  </>;
}
