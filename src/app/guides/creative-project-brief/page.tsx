import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";
import { Block, PageHead, SideCard } from "@/components/ui";

export const metadata = pageMetadata(routes.brief, "How to Write a Creative Project Brief", "A practical brief template for video, design or community campaigns. Define the audience, deliverables, budget and approvals before finding talent.", "talent");

export default function CreativeProjectBrief() {
  return <>
    <PageHead crumb="Project brief guide" id="guide-title" title="How to write a creative project brief" lede="A brief can be a short message. Say what needs making, who it’s for and what’s already decided." />
    <div className="sec"><div className="wrap layout"><div>
      <Block first id="audience" title="1. Start with the audience"><p>Who should see this, and what do you want them to do afterwards? A recap for people who came to an event needs different footage from a video inviting people to the next one.</p></Block>
      <Block id="outputs" title="2. List what you need back"><p>A 60-second vertical video with captions and a landscape cut are two outputs. Give each its own line. Say where you’ll publish them and whether you need the editable files.</p></Block>
      <Block id="fixed" title="3. Share what’s fixed"><p>Include the date, budget range and location. Name one person to collect feedback and approve the work, and say who will arrange consent, venue access or brand files.</p></Block>
      <Block id="template" title="Download the brief template"><p>A plain-text template with these headings, ready to fill in and share.</p><p style={{ marginTop: 20 }}><a className="btn outline" href="/downloads/creative-project-brief.txt" download>Download the brief template (.txt)</a></p></Block>
    </div>
    <SideCard title="Ready to share a brief?" text="The rough version is enough to start a conversation." intent="talent" label="Message on WhatsApp" links={[["#audience", "Audience"], ["#outputs", "Outputs"], ["#fixed", "What’s fixed"], ["#template", "Template"]]} />
    </div></div>
  </>;
}
