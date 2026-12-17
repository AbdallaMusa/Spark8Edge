import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";
import { BriefComposer } from "@/components/Composer";
import { Block, PageHead, SampleBrief, SideCard, Steps } from "@/components/ui";

export const metadata = pageMetadata(routes.talent, "Find Creative Talent for Your Project in Nairobi", "Share a short project brief with Spark8Edge. We’ll discuss whether we know someone suitable and available, and you choose who to work with.", "talent");

export default function FindTalent() {
  return <>
    <PageHead crumb="Find talent" id="talent-title" title="Find someone for your creative project" lede="Send a short brief. We’ll discuss whether we know someone suitable and available, and you choose who to work with." />
    <div className="sec"><div className="wrap layout"><div>
      <Block first id="consultation-form" title="Write your brief">
        <p>Answer four questions. We turn them into a WhatsApp message you can edit before sending. Nothing is stored on this page.</p>
        <BriefComposer />
      </Block>
      <Block id="process" title="How it works">
        <Steps items={[["Share your brief", "What you need, when it’s due and roughly what you can spend. If the budget is undecided, say so."], ["We discuss the fit", "We tell you whether we know someone suitable and available."], ["You choose and agree terms", "You decide who to work with, and agree scope, fees and timing before work begins."]]} />
      </Block>
      <Block id="example" title="What a good brief includes">
        <p>The example below is an illustration, not client work.</p>
        <div style={{ marginTop: 24 }}><SampleBrief note="Illustration" title="Event recap video" rows={[["Deliverables", "One captioned 60-second vertical video"], ["Audience", "People deciding whether to attend the next event"], ["Agree first", "Filming consent, deadline and final approver"]]} /></div>
        <p style={{ marginTop: 20 }}><a className="more" href={routes.brief}>Read the project brief guide</a></p>
      </Block>
    </div>
    <SideCard title="Prefer to talk first?" text="Send a short message and we’ll arrange a conversation." intent="talent" label="Message on WhatsApp" links={[["#consultation-form", "Write your brief"], ["#process", "How it works"], ["#example", "What a good brief includes"]]} />
    </div></div>
  </>;
}
