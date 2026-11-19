import Link from "next/link";
import ContactLink from "@/components/ContactLink";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata("/guides/creative-project-brief", "How to Write a Creative Project Brief", "A practical brief template for video, design or community campaigns. Define the audience, deliverables, budget and approvals before finding talent.", "talent");

export default function CreativeProjectBrief() {
  return <article className="guide-page">
    <section className="guide-header" aria-labelledby="guide-title"><div className="wrap guide-front">
      <div className="front-copy"><Link className="text-link" href="/organization" prefetch={false}>Find talent</Link><p className="kicker">Spark8Edge field guide</p><h1 id="guide-title">How to write a creative project brief</h1><p className="lede">A brief can be a short message. Say what needs making, who it’s for and what’s already decided.</p><a className="button" href="/downloads/creative-project-brief.txt" download>Download the brief template</a></div>
      <nav className="guide-index" aria-label="On this page"><p>In this guide</p><ol><li><a href="#audience">Start with the audience</a></li><li><a href="#deliverables">List what you need back</a></li><li><a href="#constraints">Share what’s fixed</a></li></ol></nav>
    </div></section>
    <section className="wrap guide-step" id="audience" aria-labelledby="guide-audience"><span aria-hidden="true">01</span><div className="prose"><h2 id="guide-audience">Start with the audience</h2><p>Who should see this, and what do you want them to do afterwards? A recap for people who came to an event calls for different footage from a video inviting people to the next one.</p></div></section>
    <section className="wrap guide-step" id="deliverables" aria-labelledby="guide-deliverables"><span aria-hidden="true">02</span><div className="prose"><h2 id="guide-deliverables">List what you need back</h2><p>A 60-second vertical video with captions and a landscape cut are two outputs. Give each its own line. Say where you’ll publish them and whether you need the editable files.</p></div></section>
    <section className="wrap guide-step" id="constraints" aria-labelledby="guide-constraints"><span aria-hidden="true">03</span><div className="prose"><h2 id="guide-constraints">Share what’s fixed</h2><p>Include the date, budget range and location. Name one person to collect feedback and approve the work. Say who will arrange consent, venue access or brand files before work starts.</p><aside className="guide-sample"><h3>Sample: a community event recap</h3><p>A youth organisation needs one 60-second vertical video and three stills for its social channels. The organisation will handle venue access and filming permission. The brief includes the event date and first-cut deadline. This is a sample, not client work.</p></aside></div></section>
    <section className="warm-panel section-space" aria-labelledby="guide-send"><div className="wrap work-grid"><h2 id="guide-send">The rough version is enough.</h2><div className="prose"><p>Share it and we can discuss what experience the work calls for and whether there’s a fit.</p><ContactLink intent="talent">Send your brief on WhatsApp</ContactLink></div></div></section>
  </article>;
}
