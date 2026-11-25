import Link from "next/link";
import ContactLink from "@/components/ContactLink";
import { displayPhone, email, phone } from "@/config/contact.mjs";
import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(routes.contact, "Contact Spark8Edge", "Contact Spark8Edge in Nairobi about practical creative training, finding talent for a project, or proposing a partnership.");

const enquiries = [
  { title: "Training", intent: "training", href: routes.training, note: "Ask about the programme, dates or fees." },
  { title: "Project talent", intent: "talent", href: routes.talent, note: "Send a short brief and tell us when you need the work." },
  { title: "Partnerships", intent: "partner", href: routes.partnerships, note: "Tell us about your organisation and what you have in mind." },
] as const;

export default function Contact() {
  return <div className="wrap address-book">
    <section className="page-intro contact-opening" aria-labelledby="contact-title"><p className="kicker">Nairobi, Kenya</p><h1 id="contact-title">Contact Spark8Edge</h1><p className="lede">You can edit the WhatsApp draft before sending it.</p></section>
    <section className="address-topics" aria-labelledby="contact-topics"><h2 id="contact-topics">WhatsApp enquiries</h2><ul>
      {enquiries.map(({ title, intent, note, href }) => <li key={intent}><div><h3><Link href={href} prefetch={false}>{title}</Link></h3><p>{note}</p></div><ContactLink intent={intent} quiet>Message about {title.toLowerCase()}</ContactLink></li>)}
    </ul></section>
    <section className="address-direct" aria-labelledby="contact-else"><h2 id="contact-else">Email or phone</h2><p>For general questions:</p><ul><li><a className="text-link" href={`mailto:${email}`}>{email}</a></li><li><a className="text-link" href={`tel:${phone}`}>{displayPhone}</a></li></ul></section>
    <section className="address-note prose" aria-labelledby="contact-note"><h2 id="contact-note">What to share</h2><p>A few lines about what you need are enough. Keep ID, payment details and confidential files out of your first message.</p></section>
  </div>;
}
