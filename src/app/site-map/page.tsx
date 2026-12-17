import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";
import { PageHead } from "@/components/ui";

export const metadata = {
  ...pageMetadata(routes.map, "Site Map", "Browse Spark8Edge’s training, project talent, partnerships and resources."),
  robots: { index: false, follow: process.env.VERCEL_ENV !== "preview" },
};

const pages = [
  ["Home", routes.home, "What we do and how to start."],
  ["Training", routes.training, "What to ask about the programme, dates and fees."],
  ["Find talent", routes.talent, "Write a project brief and see how it works."],
  ["Partnerships", routes.partnerships, "Host a group, offer a project or give feedback."],
  ["About Spark8Edge", routes.about, "Why we started and who leads the business."],
  ["Contact", routes.contact, "Choose a topic and message us, or email."],
  ["Creative project brief guide", routes.brief, "Read the guide and download a plain-text template."],
] as const;

export default function SiteMap() {
  return <>
    <PageHead crumb="Site map" id="map-title" title="Site map" lede="Every page on the Spark8Edge website." />
    <section className="sec" aria-labelledby="map-list"><div className="wrap">
      <h2 id="map-list" className="small" style={{ marginBottom: 16 }}>All pages</h2>
      <ul className="sitemap-list">{pages.map(([title, href, detail]) => <li key={href}><a className="more" href={href}>{title}</a><p>{detail}</p></li>)}</ul>
    </div></section>
  </>;
}
