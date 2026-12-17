import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";
import { Block, Cta, PageHead, SideCard, Steps } from "@/components/ui";

export const metadata = pageMetadata(routes.partnerships, "Partner with Spark8Edge in Nairobi", "Work with Spark8Edge to make practical creative training easier to reach in Nairobi: host a learner group, offer a live project or give time and feedback.", "partnerships");

export default function Partnerships() {
  return <>
    <PageHead crumb="Partnerships" id="partnerships-title" title="Partner with Spark8Edge" lede="We’re looking for organisations in Nairobi that can help make practical creative training easier to reach." />
    <div className="sec"><div className="wrap layout"><div>
      <Block first id="ways" title="Ways to partner">
        <p>Partnerships can start small. Tell us what you could offer and who you already work with.</p>
        <div className="grid2">
          <div id="host"><h3>Host a learner group</h3><p>A room on a Saturday, or help reaching a group of young people you already work with.</p></div>
          <div id="project"><h3>Offer a live project</h3><p>Something your organisation needs made, with a clear audience, a deadline and someone to give feedback.</p></div>
          <div id="mentor" className="wide"><h3>Give time and feedback</h3><p>Review a learner’s draft and explain what’s working, what could change and how you’d approach a similar brief.</p></div>
        </div>
      </Block>
      <Block id="process" title="How a partnership comes together">
        <Steps items={[["Tell us who it’s for", "Your organisation, the group you work with and what you could contribute."], ["Work out what’s feasible", "People, time, space, equipment and support."], ["Agree a small first step", "Who does what, and how we’ll both tell whether it was useful."]]} />
      </Block>
      <Block id="example" title="An example">
        <p>A youth group has a room free on Saturdays. The group invites learners and arranges the room. Together we check what people want to learn and whether the programme fits, then agree on the equipment and support needed before setting a date.</p>
        <p className="small">This is an illustration, not an existing partnership.</p>
      </Block>
    </div>
    <SideCard title="Discuss a partnership" text="Start with your organisation’s name, who you work with and what you could bring." intent="partner" label="Message on WhatsApp" links={[["#ways", "Ways to partner"], ["#process", "How it comes together"], ["#example", "An example"]]} />
    </div></div>
    <Cta id="contact" title="Let’s find a first step together" text="A short message is enough. We’ll reply to arrange a conversation." />
  </>;
}
