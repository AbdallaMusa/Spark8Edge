import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { ContactBand } from "@/components/OfferPage";
import ContactLink from "@/components/ContactLink";

export const metadata = pageMetadata("/organization", "Find Creative and Digital Talent in Nairobi", "Need help with a video, design or campaign brief? Discuss your project with Spark8Edge and decide who you want to work with.", "talent");

export default function Organisation() {
  return <>
    <section className="talent-front" aria-labelledby="talent-title"><div className="wrap split-feature talent-grid">
      <div className="front-copy"><p className="kicker">For organisations</p><h1 id="talent-title">Find someone for your next project</h1><p className="lede">Tell us what needs making. We’ll discuss whether there’s a fit in the network we’re building. You decide who to work with.</p><ContactLink intent="talent">Share a brief on WhatsApp</ContactLink></div>
      <aside className="specimen talent-specimen" aria-label="Sample project brief"><p className="kicker">Sample brief · Not client work</p><h2>Campaign graphics for a youth group</h2><dl><div><dt>Make</dt><dd>A poster and two social graphics</dd></div><div><dt>For</dt><dd>People interested in a neighbourhood event</dd></div><div><dt>Agree first</dt><dd>Copy, formats, deadline and one approver</dd></div></dl><Link className="text-link" href="/guides/creative-project-brief" prefetch={false}>Use the brief template</Link></aside>
    </div></section>
    <section className="section-space" aria-labelledby="talent-work"><div className="wrap work-grid"><h2 id="talent-work">Bring the work, not a job title.</h2><ul className="work-list"><li><strong>Video</strong><span>An event recap or a set of short edits.</span></li><li><strong>Design</strong><span>A poster, a presentation or campaign graphics.</span></li><li><strong>Photography</strong><span>Images for a website, event or report.</span></li></ul></div></section>
    <section className="warm-panel section-space" id="brief" aria-labelledby="talent-brief"><div className="wrap brief-grid"><div className="prose narrow"><h2 id="talent-brief">What belongs in the first message?</h2><p>You don’t need a finished proposal. Share enough to tell whether the project is ready to brief.</p><Link className="text-link" href="/guides/creative-project-brief" prefetch={false}>Read the project brief guide</Link></div><ul className="checklist"><li>What you need and who it’s for</li><li>Approximate deadline and budget range</li><li>Who will give feedback and approve the work</li></ul></div></section>
    <section className="section-space" aria-labelledby="talent-process"><div className="wrap"><h2 id="talent-process">How a talent enquiry works</h2><ol className="step-grid"><li><h3>Send the rough brief</h3><p>A few lines about the work are enough.</p></li><li><h3>Discuss the fit</h3><p>We talk about what the work calls for. If there’s no match, we’ll say so.</p></li><li><h3>Make the decision</h3><p>Review relevant work and agree on scope and terms before starting.</p></li></ol></div></section>
    <ContactBand intent="talent" title="Send us the rough version." action="Share a brief on WhatsApp" note="Start with what needs making, when you need it and the budget range." />
  </>;
}
