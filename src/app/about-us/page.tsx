import Link from "next/link";
import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(routes.about, "About Spark8Edge", "Learn about Spark8Edge, a Nairobi business working on practical creative training and helping organisations find people for projects.");

export default function About() {
  return <div className="wrap about-layout">
    <section className="page-intro" aria-labelledby="about-title"><p className="kicker">Nairobi, Kenya</p><h1 id="about-title">About Spark8Edge</h1><p className="lede">Spark8Edge is a Nairobi business that runs practical creative training and helps organisations find people for project work.</p></section>
    <section className="chapter prose" aria-labelledby="about-gap"><h2 id="about-gap">Why we do this work</h2><p>It’s hard to get a first creative project when you have no work to show. It’s also hard for a small organisation to know who to call when it needs something made. We started Spark8Edge to work on both problems.</p></section>
    <section className="chapter about-founder" aria-labelledby="about-founder-name"><div><p className="kicker">Founder and CEO</p><h2 id="about-founder-name">Vanessa Mwando</h2></div><div className="prose"><p>Vanessa worked in the NGO sector before starting Spark8Edge. She leads the business and its work with local organisations.</p></div></section>
    <section className="chapter prose" id="building" aria-labelledby="about-building"><h2 id="about-building">What we’re working on</h2><p>We have one <Link href={routes.training} prefetch={false}>training programme</Link> and we’re building a local network for <Link href={routes.talent} prefetch={false}>project work</Link>. We’d like to hear from <Link href={routes.partnerships} prefetch={false}>organisations</Link> that could bring a group, a venue or a brief.</p></section>
    <section className="chapter prose about-contact" aria-labelledby="about-contact"><h2 id="about-contact">Get in touch</h2><Link className="text-link" href={routes.contact} prefetch={false}>Choose how to contact us</Link></section>
  </div>;
}
