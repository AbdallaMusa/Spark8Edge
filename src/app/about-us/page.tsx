import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";
import { Block, Cta, PageHead } from "@/components/ui";

export const metadata = pageMetadata(routes.about, "About Spark8Edge", "Spark8Edge is a Nairobi business that runs practical creative training and connects organisations with people for project work.", "home");

export default function About() {
  return <>
    <PageHead crumb="About" id="about-title" title="About Spark8Edge" lede="A Nairobi business that runs practical creative training and connects organisations with people for project work." />
    <div className="sec"><div className="wrap" style={{ maxWidth: "min(860px, 100% - var(--pad) * 2)" }}>
      <Block first id="why" title="Why we started"><p>It’s hard to get a first creative project without work to show. It’s also hard for a small organisation to know who to call when it needs something made. Spark8Edge works on both problems.</p></Block>
      <Block id="leadership" title="Leadership"><p><strong style={{ color: "var(--t1)" }}>Vanessa Mwando, Founder and CEO.</strong> Vanessa worked in the NGO sector before founding Spark8Edge. She leads the business and its work with local organisations.</p></Block>
      <Block id="now" title="Where we are now"><p>We run one <a href={routes.training}>training programme</a>, we’re building a local network for <a href={routes.talent}>project work</a>, and we’re looking for <a href={routes.partnerships}>partner organisations</a>.</p></Block>
    </div></div>
    <Cta title="Work with us" text="Training, a project or a partnership. We’d be glad to hear from you." />
  </>;
}
