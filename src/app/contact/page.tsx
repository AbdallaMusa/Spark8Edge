import { contactHref, email } from "@/config/contact.mjs";
import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";
import { TopicComposer } from "@/components/Composer";
import { Block, PageHead } from "@/components/ui";

export const metadata = pageMetadata(routes.contact, "Contact Spark8Edge", "Contact Spark8Edge on WhatsApp or email about training, project talent or partnerships in Nairobi.");

export default function Contact() {
  return <>
    <PageHead crumb="Contact" id="contact-title" title="Contact us" lede="Choose a topic and we’ll prepare a WhatsApp message you can edit before sending. You can also email us." />
    <div className="sec"><div className="wrap layout">
      <Block first id="message" title="What would you like to discuss?"><TopicComposer /></Block>
      <aside className="side" aria-labelledby="other-title" data-enter="">
        <h2 id="other-title">Other ways to reach us</h2>
        <p>Email <a href={`mailto:${email}`}>{email}</a></p><p>Based in Nairobi, Kenya</p>
        <nav className="quick" aria-label="Message us directly">
          <a href={contactHref("partner")}>Partnership on WhatsApp</a>
          <a href={contactHref("training")}>Training on WhatsApp</a>
          <a href={contactHref("talent")}>Find talent on WhatsApp</a>
        </nav>
        <nav aria-label="Services"><a href={routes.training}>Training</a><a href={routes.talent}>Find talent</a><a href={routes.partnerships}>Partnerships</a></nav>
      </aside>
    </div></div>
  </>;
}
