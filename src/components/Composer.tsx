"use client";

import { useEffect, useRef, useState } from "react";
import { drafts, whatsAppHref } from "@/config/contact.mjs";

function Preview({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = box.current;
    if (!el) return;
    el.classList.add("changed");
    const id = requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("changed")));
    return () => cancelAnimationFrame(id);
  }, [text]);
  return <div className="preview">
    <span className="small">Message preview</span>
    <div className="msg" ref={box} aria-live="polite">{text}</div>
    <a className="btn primary" href={whatsAppHref(text)}>Send on WhatsApp</a>
  </div>;
}

const briefFields = [
  ["what", "What needs making?", "For example, a poster and two social graphics"],
  ["who", "Who is it for?", "For example, young people near the venue"],
  ["when", "When do you need it?", "For example, first draft in two weeks"],
  ["approver", "Who approves the work?", "For example, our programme lead"],
] as const;

export function BriefComposer() {
  const [values, setValues] = useState<Record<string, string>>({});
  const v = (key: string) => values[key]?.trim() || "…";
  const text = `Hi Spark8Edge, I’m looking for talent.\n\nWhat we need made: ${v("what")}\nWho it’s for: ${v("who")}\nDeadline: ${v("when")}\nWho approves it: ${v("approver")}`;
  return <div className="form">
    {briefFields.map(([name, label, hint]) => <label className="field" key={name}>{label}
      <input className="in" name={name} placeholder={hint} autoComplete="off"
        onChange={event => setValues(old => ({ ...old, [name]: event.target.value }))} /></label>)}
    <Preview text={text} />
  </div>;
}

const topics = [
  ["partner", "Partnership", "Host a group, offer a project or give feedback"],
  ["training", "Training", "Ask about the programme, dates and fees"],
  ["talent", "Find talent", "Share a project brief"],
] as const;

export function TopicComposer() {
  const [topic, setTopic] = useState<(typeof topics)[number][0]>("partner");
  const [extra, setExtra] = useState("");
  const text = drafts[topic] + (extra.trim() ? `\n\n${extra.trim()}` : "");
  return <div className="form">
    <fieldset className="choice"><legend className="small">Topic</legend>
      {topics.map(([value, label, note]) => <label key={value}>
        <input type="radio" name="topic" value={value} checked={topic === value} onChange={() => setTopic(value)} />
        <span>{label}<small>{note}</small></span></label>)}
    </fieldset>
    <label className="field"><span>Anything to add? <span className="opt">Optional</span></span>
      <textarea className="in" name="extra" placeholder="For example, we’re a youth group in Eastlands with a room free on Saturdays"
        value={extra} onChange={event => setExtra(event.target.value)} /></label>
    <Preview text={text} />
    <p className="small">Please don’t send ID numbers, payment details or confidential files in a first message.</p>
  </div>;
}
