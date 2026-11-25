import { pageMetadata } from "@/lib/pageMetadata";
import { ContactBand } from "@/components/OfferPage";
import { SectionIndex } from "@/components/SectionIndex";
import { routes } from "@/config/site";

export const metadata = pageMetadata(routes.partnerships, "Training and Community Partnerships in Kenya", "Discuss hosting training, sharing a creative project or reviewing learner work with Spark8Edge in Nairobi.", "partnerships");

export default function Partnerships() {
  return <div className="wrap">
    <section className="partner-opening" aria-labelledby="partners-title">
      <div className="page-intro"><p className="kicker">For organisations and community groups</p><h1 id="partners-title">Partner with Spark8Edge</h1><p className="lede">Work with us to make practical creative training easier to access. Tell us who you already work with and what you could offer.</p></div>
      <SectionIndex items={[["contribute", "What you could offer"], ["partner-brief", "Example"], ["next-steps", "What happens next"], ["contact", "Contact"]]} />
    </section>
    <section className="rule-section partner-roles" id="contribute" aria-labelledby="partners-roles"><h2 id="partners-roles">What you could offer</h2><dl className="detail-table partner-list">
      <div id="host"><dt>Space or help reaching learners</dt><dd>If you run a youth group or have a room people can use, let’s talk about who could take part and what the space would need.</dd></div>
      <div id="project"><dt>A project for people to work on</dt><dd>Tell us about something your organisation needs made. Share who it’s for, when it’s due and who could give feedback.</dd></div>
      <div id="mentor"><dt>Time to review work</dt><dd>Look at a draft with someone. Explain what’s working, what could change and how you’d handle a similar brief.</dd></div>
    </dl></section>
    <section className="rule-section reading-section partner-example" id="partner-brief" aria-labelledby="partners-example"><div><p className="kicker">Example partnership</p><h2 id="partners-example">A youth group has a room on Saturdays</h2></div><div className="prose"><p>The group could invite learners and arrange the room. Together we’d check what people want to learn and whether the programme fits. Before setting a date, we’d agree on the equipment and support people need.</p><p className="small-print">This is an example, not an existing partnership.</p></div></section>
    <section className="rule-section reading-section" id="next-steps" aria-labelledby="partners-process"><h2 id="partners-process">What happens next</h2><div className="prose"><p>We’ll talk through who the idea is for and what each side can offer. If there’s a fit, we can agree on a small first step and who’ll be responsible for it.</p></div></section>
    <ContactBand intent="partner" title="Tell us what you have in mind" action="Talk partnerships on WhatsApp" note="Start with the name of your organisation, the people you work with and what you could bring." />
  </div>;
}
