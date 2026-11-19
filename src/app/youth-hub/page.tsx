import { pageMetadata } from "@/lib/pageMetadata";
import { ContactBand } from "@/components/OfferPage";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import ContactLink from "@/components/ContactLink";

export const metadata = pageMetadata("/youth-hub", "Creative and Digital Skills Training in Nairobi", "Ask about Spark8Edge’s practical creative training in Nairobi, including what the programme covers, current dates, fees and equipment requirements.", "talent");

export default function Training() {
  return <>
    <section className="training-front" aria-labelledby="training-title"><div className="wrap training-grid">
      <div className="front-copy"><p className="kicker">Training in Nairobi</p><h1 id="training-title">Training for creative and digital work</h1><p className="lede">Tell us what you’d like to make. We’ll explain what our practical programme covers and whether it fits your goal.</p><ContactLink intent="training">Ask about training on WhatsApp</ContactLink></div>
      <aside className="training-sheet" aria-label="Training at a glance"><h2>Before you enrol</h2><dl><div><dt>What we offer</dt><dd>One practical training programme</dd></div><div><dt>Ask us about</dt><dd>Content, dates, fees and how it’s taught</dd></div><div><dt>Check what you’ll need</dt><dd>Time, equipment and any entry requirements</dd></div></dl></aside>
    </div></section>
    <section className="section-space" aria-labelledby="training-goal"><div className="wrap split-feature training-feature">
      <EditorialPhoto photo="desk" /><div className="prose narrow"><h2 id="training-goal">Start with something you want to make.</h2><p>Maybe you want to edit a one-minute video or plan a week of content for a group. Tell us what you’ve tried and where you got stuck. If you’ve made something already, a link is enough.</p><p>Those are examples of goals to bring to the conversation, not a list of course modules.</p></div>
    </div></section>
    <section className="warm-panel section-space" aria-labelledby="training-steps"><div className="wrap"><h2 id="training-steps">From a first message to a decision</h2><ol className="step-grid"><li><h3>Share your goal</h3><p>A few lines about what you want to learn and what you can do now.</p></li><li><h3>Ask what it takes</h3><p>Check the current timing, format and equipment before making plans.</p></li><li><h3>Decide if it fits</h3><p>Ask for the enrolment steps if the programme works for you.</p></li></ol></div></section>
    <section className="section-space" aria-labelledby="training-faq"><div className="wrap faq-grid"><h2 id="training-faq">Questions worth asking</h2><div className="answers"><details><summary>Do I need experience or my own equipment?</summary><p>Tell us what equipment you can access and what you’ve tried. We’ll explain the current requirements.</p></details><details><summary>Where can I get dates, fees and the training format?</summary><p>Message us for the current details. We don’t list an intake as open before it’s confirmed.</p></details><details><summary>Does the programme guarantee work?</summary><p>No. Training helps you build skills; any project opportunity depends on the work and who’s available.</p></details></div></div></section>
    <ContactBand intent="training" title="Is the programme right for you?" action="Ask about dates on WhatsApp" note="Tell us what you’d like to learn and any practical questions you have." />
  </>;
}
