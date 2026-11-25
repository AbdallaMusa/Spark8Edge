import { pageMetadata } from "@/lib/pageMetadata";
import { ContactBand } from "@/components/OfferPage";
import ContactLink from "@/components/ContactLink";
import { SectionIndex } from "@/components/SectionIndex";
import { routes } from "@/config/site";

export const metadata = pageMetadata(routes.training, "Creative and Digital Skills Training in Nairobi", "Ask about Spark8Edge’s practical creative training in Nairobi, including what the programme covers, current dates, fees and equipment requirements.", "talent");

export default function Training() {
  return <>
    <div className="wrap course-layout">
      <section className="page-intro course-opening" aria-labelledby="training-title">
        <p className="kicker">For learners in Nairobi</p><h1 id="training-title">Training for creative and digital work</h1><p className="lede">Tell us what you’d like to learn. We’ll explain what the programme covers and help you work out whether it suits you.</p>
      </section>
      <aside className="course-sidebar" aria-label="Training enquiry and page contents">
        <div className="course-note"><h2>Ask about training</h2><p>Message us for the current dates, fees and entry requirements.</p><ContactLink intent="training">Message us on WhatsApp</ContactLink></div>
        <SectionIndex items={[["programme", "Programme details"], ["first-steps", "How to enquire"], ["questions", "Common questions"], ["application-form", "Contact"]]} />
      </aside>
      <div className="course-reading">
        <section className="chapter" id="programme" aria-labelledby="training-details"><h2 id="training-details">Programme details</h2>
          <dl className="detail-table">
            <div><dt>Focus</dt><dd>Practical skills for creative and digital work.</dd></div>
            <div><dt>Content</dt><dd>Tell us which skill you want to learn and ask if the current programme covers it.</dd></div>
            <div><dt>Schedule and cost</dt><dd>Ask for the next available dates, the training format and the total fee.</dd></div>
            <div><dt>Equipment</dt><dd>Check what you need to bring or install before planning to attend.</dd></div>
          </dl>
        </section>
        <section className="chapter prose" id="first-steps" aria-labelledby="training-steps"><h2 id="training-steps">How to enquire</h2><p>You could say, “I’ve filmed a short interview on my phone. Can I learn to edit it?” Tell us what you’ve tried and what you want to do next. If the programme sounds right after we’ve talked, ask us how to enrol.</p></section>
        <section className="chapter" id="questions" aria-labelledby="training-faq"><h2 id="training-faq">Common questions</h2>
          <div className="answers"><details><summary>Can I enquire if I’m new to this?</summary><p>Yes. Tell us what you’d like to learn, and we can explain what prior experience, if any, the programme expects.</p></details><details><summary>Do I need a portfolio to get in touch?</summary><p>No. A short message about what you want to learn is enough.</p></details><details><summary>Will training lead to a job?</summary><p>We don’t promise jobs or project placements. Separate project enquiries depend on the brief, fit and availability.</p></details></div>
        </section>
      </div>
    </div>
    <ContactBand intent="training" title="Ask about the programme" action="Ask about training on WhatsApp" note="The draft asks about dates, fees and format. You can add a line about what you want to learn." />
  </>;
}
