import Link from "next/link";
import { ContactBand } from "@/components/OfferPage";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata("/about-us", "About Spark8Edge and What We’re Building", "Learn what Spark8Edge is building in Nairobi: practical creative training, a local project network, and partnerships that connect the two.");

export default function About() {
  return <>
    <section className="about-front" aria-labelledby="about-title"><div className="wrap about-hero">
      <p className="kicker">About Spark8Edge</p><h1 id="about-title">More ways to learn and do creative work</h1>
      <p className="lede">We want more people in Nairobi to have somewhere to practise a skill, get useful feedback and take on work they can point to.</p><Link className="text-link" href="#building" prefetch={false}>See what we’re building</Link>
    </div></section>
    <section className="section-space" aria-labelledby="about-gap"><div className="wrap work-grid"><h2 id="about-gap">The hardest project to get can be the first.</h2><div className="prose"><p>Learners need something to work on beyond a tutorial. Small organisations may have work ready to give someone but no clear place to look.</p><p>Spark8Edge is building a way for those needs to meet.</p></div></div></section>
    <section className="warm-panel section-space" id="building" aria-labelledby="about-building"><div className="wrap"><h2 id="about-building">What we’re building now</h2><ul className="build-list"><li><h3>One practical programme</h3><p>A place to work on a skill you can put to use.</p><Link className="text-link" href="/youth-hub" prefetch={false}>Explore training</Link></li><li><h3>A local project network</h3><p>Organisations bring a brief and make the final decision on who does the work.</p><Link className="text-link" href="/organization" prefetch={false}>Find project talent</Link></li><li><h3>Room for partners</h3><p>Local groups can bring a venue, a brief or time to mentor.</p><Link className="text-link" href="/partnerships" prefetch={false}>See ways to contribute</Link></li></ul></div></section>
    <section className="section-space" aria-labelledby="about-progress"><div className="wrap progress-notes"><h2 id="about-progress">What progress would look like</h2><div className="progress-pair"><div><h3>For a learner</h3><p>A piece of work they can share and explain: what they made, why and what they’d change.</p></div><div><h3>For an organisation</h3><p>A project brief clear enough to commission, or training that fits the people it supports.</p></div></div><p className="muted">These are outcomes we’re working towards, not results we claim to have delivered.</p></div></section>
    <ContactBand intent="partner" title="Help shape what comes next." action="Talk to Spark8Edge on WhatsApp" note="Tell us about a group you support or a project you’d like to try." />
  </>;
}
