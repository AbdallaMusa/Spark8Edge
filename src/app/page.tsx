import Link from "next/link";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { ContactBand } from "@/components/OfferPage";
import { routes } from "@/config/site";
import { organization, JsonLd } from "@/lib/structuredData";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(routes.home, "Creative Training and Project Talent in Nairobi", "Spark8Edge runs a practical training programme, helps local organisations find project talent, and works with groups that want to make training more accessible.", "partnerships");

const pathways = [
  { name: "Training", href: routes.training, description: "Ask what the programme covers, when it runs and what you’ll need." },
  { name: "Find talent", href: routes.talent, description: "Tell us what needs making. We’ll discuss who could do the work." },
  { name: "Partnerships", href: routes.partnerships, description: "Bring a learner group, a room or a creative project." },
];

export default function Home() {
  return <>
    <JsonLd data={organization} />
    <section className="masthead" aria-labelledby="home-title"><div className="wrap">
      <div className="edition-line"><span>Creative training and project support</span><span>Nairobi, Kenya</span></div>
      <div className="masthead-grid">
        <h1 id="home-title">Creative training and project talent in Nairobi</h1>
        <div className="masthead-note"><p>We run practical training and help organisations find people for creative projects. We’re looking for local partners who can host or support training.</p><Link className="button" href={routes.partnerships} prefetch={false}>Explore partnerships</Link></div>
      </div>
      <nav className="audience-index" aria-label="Explore by audience"><ul>{pathways.map(({ name, href, description }) => <li key={href}>
        <Link href={href} prefetch={false}><strong>{name}</strong><span>{description}</span><span className="row-arrow" aria-hidden="true">→</span></Link>
      </li>)}</ul></nav>
    </div></section>
    <section className="field-note wrap" aria-labelledby="field-note-title">
      <div className="field-note-copy"><p className="kicker">Partnerships</p><h2 id="field-note-title">A room for a group to learn in</h2><p>A room on a Saturday could be enough to start a conversation. If your organisation already works with a group in Nairobi and has space to spare, we can talk about what people want to learn and what they’d need to take part.</p><a className="text-link" href={routes.partnerships + "#host"}>See how hosting could work</a></div>
      <EditorialPhoto photo="skyline" />
    </section>
    <section className="resource-strip" aria-labelledby="home-brief"><div className="wrap resource-pass">
      <div><p className="kicker">Free project resource</p><h2 id="home-brief">A brief you can send in one message</h2></div>
      <div className="prose"><p>If you’re asking someone to make a poster or edit a video, tell them who it’s for, what you need back and when you need it. Our template gives you a place to start.</p><Link className="text-link" href={routes.brief} prefetch={false}>Read the project brief guide</Link></div>
    </div></section>
    <ContactBand intent="partner" title="Have a partnership in mind?" action="Talk partnerships on WhatsApp" note="Tell us who you work with and what you have in mind. You don’t need to send a proposal." />
  </>;
}
