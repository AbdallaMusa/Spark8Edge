import { contactHref, email } from "@/config/contact.mjs";
import { routes } from "@/config/site";
import { organization, JsonLd } from "@/lib/structuredData";
import { pageMetadata } from "@/lib/pageMetadata";
import { Cta, Photo, SampleBrief, at } from "@/components/ui";

export const metadata = pageMetadata(routes.home, "Creative Training and Project Talent in Nairobi", "Spark8Edge runs practical creative training in Nairobi, connects organisations with people for project work, and partners with local groups to make training easier to reach.", "home");

const audiences = [
  [routes.partnerships, "For organisations and community groups", "Host a learner group, offer a project or give feedback"],
  [routes.training, "For learners", "Ask what the programme covers, when it runs and what it costs"],
  [routes.talent, "For organisations with a project", "Share a brief and discuss who could do the work"],
] as const;

const terms = [
  ["A short brief is enough", "Start with a few lines. A full proposal can wait until we’ve talked."],
  ["Terms agreed first", "Scope, fees and timing are agreed before any work begins."],
  ["Nothing stored on our site", "The message builders write a draft in your browser. You decide what to send."],
] as const;

export default function Home() {
  return <>
    <JsonLd data={organization} />
    <section className="hero navy" aria-labelledby="home-title"><div className="wrap">
      <div>
        <h1 id="home-title" data-enter="" style={at(0)}>Practical creative training and project talent</h1>
        <p className="lede" data-enter="" style={at(1)}>We train people in creative and digital skills, connect organisations with people for project work, and partner with local groups to make training easier to reach.</p>
        <div className="acts" data-enter="" style={at(2)}><a className="btn gold" href={routes.partnerships}>Partner with us</a><a className="btn outline" href={routes.training}>Explore training</a></div>
      </div>
      <Photo photo="conversation" priority data-enter="" style={at(3)} />
    </div></section>

    <nav className="strip" aria-label="Explore by audience"><div className="wrap">
      {audiences.map(([href, title, text], i) => <a key={href} href={href} data-reveal="" style={at(i)}><strong>{title}</strong><span>{text}</span></a>)}
    </div></nav>

    <section className="sec" aria-labelledby="services-title"><div className="wrap">
      <div className="head" data-reveal=""><h2 id="services-title">Three ways to work with us</h2><p>Spark8Edge is an early-stage Nairobi business. We’d rather tell you plainly what we offer than promise what we can’t.</p></div>
      <div className="feature" data-reveal=""><Photo photo="desk" /><div>
        <h3>Training</h3><p>A practical programme in creative and digital skills, for people who want to build work they can show.</p>
        <ul><li>Ask what the current programme covers</li><li>Dates, format and fees on request</li><li>No portfolio needed to enquire</li></ul>
        <div className="acts"><a className="btn outline" href={routes.training}>About the training</a></div></div></div>
      <div className="feature flip" data-reveal=""><div>
        <h3>Find talent</h3><p>Tell us what needs making. We’ll discuss whether we know someone suitable and available. You decide who to work with and agree terms directly.</p>
        <ul><li>Posters, social graphics, short video and photography</li><li>Start with a short brief, not a full proposal</li><li>No commitment from a first message</li></ul>
        <div className="acts"><a className="btn outline" href={routes.talent}>How it works</a><a className="more" href={routes.brief}>Project brief guide</a></div></div>
        <SampleBrief title="Poster and social graphics for a youth event" rows={[["Deliverables", "One A4 poster, two Instagram graphics"], ["Audience", "Young people who live near the venue"], ["Deadline", "First draft in two weeks"], ["Approver", "One organiser"]]} /></div>
      <div className="feature" data-reveal=""><Photo photo="skyline" /><div>
        <h3>Partnerships</h3><p>We’re looking for organisations that can help make practical creative training easier to reach in Nairobi.</p>
        <ul><li>A room or help reaching a learner group</li><li>A real project for people to practise on</li><li>Time to review work and give feedback</li></ul>
        <div className="acts"><a className="btn primary" href={routes.partnerships}>Discuss a partnership</a></div></div></div>
    </div></section>

    <section className="sec" aria-labelledby="working-title"><div className="wrap" data-reveal="">
      <div className="head"><h2 id="working-title">Working with Spark8Edge</h2><p>What organisations can expect from the first message onwards.</p></div>
      <dl className="terms">{terms.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        <div><dt>Two ways to reach us</dt><dd><a href={contactHref("general")}>WhatsApp</a> or <a href={`mailto:${email}`}>{email}</a>, whichever suits your organisation.</dd></div></dl>
    </div></section>

    <section className="sec sand" aria-labelledby="start-title"><div className="wrap">
      <div className="head" data-reveal=""><h2 id="start-title">One message, then a conversation</h2></div>
      <ol className="steps">
        <li data-reveal="" style={at(0)}><h3>Send a few lines</h3><p>Tell us who you are and what you have in mind. WhatsApp opens with a draft you can edit.</p></li>
        <li data-reveal="" style={at(1)}><h3>We talk it through</h3><p>We ask what we need to know and tell you honestly whether we can help.</p></li>
        <li data-reveal="" style={at(2)}><h3>You decide</h3><p>Nothing is booked, enrolled or agreed until you say so.</p></li>
      </ol>
    </div></section>

    <section className="sec" aria-labelledby="leader-title"><div className="wrap about" data-reveal="">
      <h2 id="leader-title">Led by Vanessa Mwando</h2>
      <div><p className="t2">Vanessa founded Spark8Edge after working in the NGO sector. She leads the business and its work with local organisations.</p>
        <p style={{ marginTop: 16 }}><a className="more" href={routes.about}>More about Spark8Edge</a></p></div>
    </div></section>

    <Cta title="Have a partnership, project or question in mind?" text="A short message is enough to start. We’ll reply and take it from there." />
  </>;
}
