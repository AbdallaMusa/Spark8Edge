import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";
import { Block, Cta, PageHead, SideCard, Steps } from "@/components/ui";

export const metadata = pageMetadata(routes.training, "Creative and Digital Skills Training in Nairobi", "Ask about Spark8Edge’s practical creative training in Nairobi, including what the programme covers, current dates, fees and equipment requirements.", "talent");

const facts = [
  ["Focus", null, "Practical skills for creative and digital work"],
  ["Location", null, "Nairobi"],
  ["What it covers", "On request", "Whether the current programme covers your skill"],
  ["Dates and format", "On request", "When it next runs and how it’s taught"],
  ["Fee", "On request", "The total and how it’s paid"],
  ["Equipment", "On request", "What to bring or install first"],
] as const;

export default function Training() {
  return <>
    <PageHead crumb="Training" id="training-title" title="Training in creative and digital skills" lede="A practical programme for people who want to build work they can show. Ask us what it covers and whether it suits you." />
    <div className="sec"><div className="wrap layout"><div>
      <Block first id="programme" title="Programme at a glance">
        <p>We only publish details once they’re confirmed. Anything marked “On request” we’ll answer when you get in touch.</p>
        <dl className="facts">{facts.map(([k, tag, v]) => <div key={k}><dt>{k}</dt><dd>{tag && <span className="tbc">{tag}</span>}{v}</dd></div>)}</dl>
      </Block>
      <Block id="first-steps" title="Before you enrol, ask us">
        <Steps items={[["What the programme covers", "For example: “I’ve filmed a short interview on my phone. Can I learn to edit it?”"], ["When it runs and the time it takes", "Dates, session length and how many weeks."], ["The full cost", "The total fee and how it’s paid."], ["What you’ll need", "Equipment, software and any experience expected."]]} />
      </Block>
      <Block id="questions" title="Frequently asked questions">
        <details className="q"><summary>Can I enquire if I’m new to this?</summary><p>Yes. Tell us what you’d like to learn, and we’ll explain what experience, if any, the programme expects.</p></details>
        <details className="q"><summary>Do I need a portfolio?</summary><p>No. A short message about what you want to learn is enough.</p></details>
        <details className="q"><summary>Will training lead to a job?</summary><p>We don’t promise jobs or project placements. Project work depends on the brief, fit and availability.</p></details>
      </Block>
    </div>
    <SideCard title="Ask about training" text="Send a message and we’ll share the details of the next programme." intent="training" label="Ask on WhatsApp" links={[["#programme", "Programme at a glance"], ["#first-steps", "Before you enrol"], ["#questions", "Questions"]]} />
    </div></div>
    <Cta id="application-form" title="Not sure it’s for you?" text="Tell us what you want to learn. We’ll say honestly whether the programme fits." />
  </>;
}
