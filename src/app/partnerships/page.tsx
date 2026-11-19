import { pageMetadata } from "@/lib/pageMetadata";
import ContactLink from "@/components/ContactLink";
import { ContactBand } from "@/components/OfferPage";
import { EditorialPhoto } from "@/components/EditorialPhoto";

export const metadata = pageMetadata("/partnerships", "Training and Community Partnerships in Kenya", "Discuss training sponsorship, a community project or mentoring with Spark8Edge in Nairobi.", "partnerships");

export default function Partnerships() {
  return <>
    <section className="partner-front" aria-labelledby="partners-title"><div className="wrap partner-hero"><div className="front-copy"><p className="kicker">For community groups and organisations</p><h1 id="partners-title">Partner with Spark8Edge</h1></div><div className="hero-side"><p className="lede">Help people get time, space or a real reason to practise creative work. We can start with one idea for the group you already support.</p><ContactLink intent="partner">Discuss a partnership on WhatsApp</ContactLink></div></div></section>
    <section className="section-space" aria-labelledby="partners-roles"><div className="wrap work-grid"><h2 id="partners-roles">What could you bring?</h2><dl className="work-list partner-roles"><div><dt>Help people attend</dt><dd>Contribute to training costs, offer a suitable space or help reach learners.</dd></div><div><dt>Bring something to make</dt><dd>Share a project your organisation actually needs and name someone who can give feedback.</dd></div><div><dt>Make time to mentor</dt><dd>Review work in progress or help someone understand how a brief works in your field.</dd></div></dl></div></section>
    <section className="warm-panel section-space" id="partner-brief" aria-labelledby="partners-brief"><div className="wrap split-feature partner-feature"><div className="prose narrow"><p className="kicker">Example · Not a current partnership</p><h2 id="partners-brief">Start with one group and a place to meet.</h2><p>A youth organisation could bring a venue and help reach learners. Before anyone commits, we’d compare what the group wants to learn, the equipment they have and the time they can give with what the programme covers.</p></div><EditorialPhoto photo="skyline" /></div></section>
    <section className="section-space" aria-labelledby="partners-message"><div className="wrap"><h2 id="partners-message">From an idea to a first step</h2><ol className="step-grid"><li><h3>Tell us the goal</h3><p>Who is it for, and what should they be able to do?</p></li><li><h3>Compare what’s possible</h3><p>Talk through what each organisation can contribute and what might get in the way.</p></li><li><h3>Agree a small start</h3><p>Decide who does what and what would tell you it was useful.</p></li></ol></div></section>
    <ContactBand intent="partner" title="Tell us about your group." action="Talk partnerships on WhatsApp" note="You can start with a few lines. A full proposal can wait." />
  </>;
}
