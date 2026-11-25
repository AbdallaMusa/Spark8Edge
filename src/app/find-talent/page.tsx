import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { ContactBand } from "@/components/OfferPage";
import { SectionIndex } from "@/components/SectionIndex";
import { contactHref } from "@/config/contact.mjs";
import { routes } from "@/config/site";

export const metadata = pageMetadata(routes.talent, "Find Creative and Digital Talent in Nairobi", "Share a brief for a creative project in Nairobi. Spark8Edge can discuss a possible fit and help you understand what to agree before you start.", "talent");

export default function FindTalent() {
  return <div className="wrap">
    <section className="project-opening" aria-labelledby="talent-title">
      <div className="page-intro"><p className="kicker">For organisations</p><h1 id="talent-title">Find someone for your next project</h1><p className="lede">If you need a poster designed or an interview edited, send us a short brief. We’ll talk through the work and see if we know someone who fits.</p><div className="project-start"><a className="button" href={contactHref("talent")} aria-label="I’ve got a brief: open WhatsApp"><span><strong>I’ve got a brief</strong></span></a><Link className="text-link" href={routes.brief} prefetch={false}><span><strong>I need to write a brief</strong></span></Link></div></div>
      <SectionIndex items={[["example", "Example brief"], ["process", "How it works"], ["brief", "What to send"], ["consultation-form", "WhatsApp enquiry"]]} />
    </section>
    <section className="rule-section project-example" id="example" aria-labelledby="talent-example"><div className="prose"><p className="kicker">Before you commission work</p><h2 id="talent-example">What a useful brief looks like</h2><p>“We need someone for social media” could mean anything. A poster and two graphics for a particular event are enough to talk about the work, the budget and when it needs to be ready.</p></div>
      <aside className="brief-document" aria-label="Sample project brief"><div className="document-heading"><span>Sample brief</span><span>Illustrative only</span></div><h3>Poster and social graphics for a youth event</h3><dl><div><dt>Deliverables</dt><dd>One A4 poster and two graphics for Instagram</dd></div><div><dt>Audience</dt><dd>Young people who live near the venue</dd></div><div><dt>Provided by the organiser</dt><dd>Event copy, venue details and logo</dd></div><div><dt>Approval</dt><dd>One organiser checks the text and signs off</dd></div></dl></aside>
    </section>
    <section className="rule-section reading-section" id="process" aria-labelledby="talent-process"><h2 id="talent-process">How it works</h2><ol className="process-list"><li><strong>Send your brief.</strong> Share what you need, when it’s due and roughly what you can spend.</li><li><strong>Discuss the fit.</strong> We’ll let you know whether we know someone suitable and available.</li><li><strong>Make the choice.</strong> You decide who to work with. Agree on scope and terms before any work begins.</li></ol></section>
    <section className="rule-section reading-section" id="brief" aria-labelledby="talent-brief"><h2 id="talent-brief">What to send us</h2><div className="prose"><p>Include your deadline and say which materials you already have. If the budget is undecided, say so. It also helps to name the person who’ll approve the work.</p><Link className="text-link" href={routes.brief} prefetch={false}>Get the project brief template</Link></div></section>
    <ContactBand intent="talent" title="Share your project brief" action="Send a brief on WhatsApp" note="A first message is enough to discuss the work. It doesn’t book anyone." />
  </div>;
}
