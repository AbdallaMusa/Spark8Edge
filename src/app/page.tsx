import Link from "next/link";
import ContactLink from "@/components/ContactLink";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { ContactBand } from "@/components/OfferPage";
import { organization, JsonLd } from "@/lib/structuredData";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata("/", "Creative Training and Talent in Nairobi", "Ask about creative training, find someone for a project or propose a partnership with Spark8Edge in Nairobi.", "home");

const paths = [
  { href: "/youth-hub", title: "Explore training", detail: "Ask what the programme covers." },
  { href: "/organization", title: "Find talent", detail: "Bring us a project brief." },
  { href: "/partnerships", title: "Partner with us", detail: "Support training or bring real work." },
];

export default function Home() {
  return <>
    <JsonLd data={organization} />
    <section className="home-front" aria-labelledby="home-title">
      <div className="wrap front-grid">
        <div className="front-copy">
          <p className="kicker">Nairobi, Kenya</p>
          <h1 id="home-title">Creative training and talent in Nairobi</h1>
          <p className="lede">Learn a creative skill, find someone for a project, or help more people get a start.</p>
          <ContactLink intent="partner">Discuss a partnership on WhatsApp</ContactLink>
          <nav className="front-paths" aria-label="Ways to work with Spark8Edge">
            {paths.map(({ href, title, detail }) => <Link key={href} href={href} prefetch={false}><span><strong>{title}</strong><small>{detail}</small></span><span className="arrow" aria-hidden="true">↗</span></Link>)}
          </nav>
        </div>
        <div className="front-photo"><EditorialPhoto photo="conversation" /></div>
      </div>
    </section>
    <section className="small-statement" aria-labelledby="home-purpose">
      <div className="wrap statement-grid"><h2 id="home-purpose">Where practice meets a real brief.</h2><div><p>Watching a tutorial is one thing. Making something for an audience, getting feedback and trying again is another. That’s the kind of practice Spark8Edge wants to make easier to find.</p><Link className="text-link" href="/about-us" prefetch={false}>What we’re building</Link></div></div>
    </section>
    <section className="section-space" aria-labelledby="home-brief">
      <div className="wrap split-feature"><div className="narrow prose"><p className="kicker">The project desk</p><h2 id="home-brief">What would go into a one-minute film?</h2><p>Say a community group wants a short event recap. The editor needs to know who will watch it, when it’s due and who can approve the cut. A few useful details beat a long proposal.</p><Link className="text-link" href="/guides/creative-project-brief" prefetch={false}>Read the project brief guide</Link></div>
      <aside className="specimen" aria-label="Sample project brief"><p className="kicker">Sample brief · Not client work</p><h3>A community event recap</h3><dl><div><dt>Deliverable</dt><dd>One captioned, vertical 60-second video</dd></div><div><dt>For</dt><dd>People deciding whether to attend the next event</dd></div><div><dt>Before filming</dt><dd>Confirm consent, audience and who signs off</dd></div></dl></aside></div>
    </section>
    <section className="partner-invite" aria-labelledby="home-contribute">
      <div className="wrap invite-grid"><h2 id="home-contribute">What could your organisation bring?</h2><ul><li>A place for people to practise.</li><li>A brief with a real audience.</li><li>Time to give useful feedback.</li></ul><Link className="text-link" href="/partnerships" prefetch={false}>Explore the partnership options</Link></div>
    </section>
    <ContactBand intent="partner" title="Let’s start with what you have." action="Message Spark8Edge on WhatsApp" note="Tell us who it’s for, what you’d like to do and what you can bring." />
  </>;
}
