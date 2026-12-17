import type { CSSProperties, ReactNode } from "react";
import { contactHref, email } from "@/config/contact.mjs";
import { routes } from "@/config/site";

type Intent = "partner" | "talent" | "training";

/** Stagger index for the reveal and entrance motion. */
export const at = (i: number) => ({ "--i": i }) as CSSProperties;

const photos = {
  team: { file: "project-team", alt: "Five young people gathered around a laptop and printed charts at a work table, one typing while the others point and read along" },
  desk: { file: "nairobi-desk", alt: "A laptop and notebook on a desk in Nairobi" },
  skyline: { file: "nairobi-skyline", alt: "A view across Nairobi’s city centre" },
};

export function Photo({ photo, priority = false, ...rest }: { photo: keyof typeof photos; priority?: boolean; [key: `data-${string}`]: string; style?: CSSProperties }) {
  const { file, alt } = photos[photo];
  const src = `/photos/${file}`;
  return <figure {...rest}>
    <img src={`${src}-1152.webp`} alt={alt} width={1152} height={768}
      srcSet={[640, 768, 1152].map(w => `${src}-${w}.webp ${w}w`).join(", ")}
      sizes="(max-width: 900px) calc(100vw - 40px), 560px"
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />
  </figure>;
}

export function PageHead({ crumb, id, title, lede }: { crumb: string; id: string; title: string; lede: string }) {
  return <section className="phead" aria-labelledby={id}><div className="wrap">
    <nav className="crumb" aria-label="Breadcrumb"><a href={routes.home}>Home</a><span aria-hidden="true">/</span><span aria-current="page">{crumb}</span></nav>
    <h1 id={id} data-enter="" style={at(0)}>{title}</h1>
    <p className="lede" data-enter="" style={at(1)}>{lede}</p>
  </div></section>;
}

export function SideCard({ title, text, intent, label, links }: { title: string; text: string; intent: Intent; label: string; links: readonly (readonly [string, string])[] }) {
  return <aside className="side" aria-labelledby="side-title" data-enter="" style={at(2)}>
    <h2 id="side-title">{title}</h2><p>{text}</p>
    <a className="btn primary" href={contactHref(intent)}>{label}</a>
    <span className="small">Opens WhatsApp with a draft you can edit. Or email <a href={`mailto:${email}`}>{email}</a></span>
    <nav aria-label="On this page">{links.map(([href, text]) => <a key={href} href={href}>{text}</a>)}</nav>
  </aside>;
}

/** The first block on a page is already on screen, so it uses the self-running entrance instead of the scroll reveal. */
export function Block({ id, title, first = false, children }: { id: string; title: string; first?: boolean; children: ReactNode }) {
  const motion = first ? { "data-enter": "", style: at(2) } : { "data-reveal": "" };
  return <section className="block" id={id} aria-labelledby={`${id}-title`} {...motion}>
    <h2 id={`${id}-title`}>{title}</h2>{children}
  </section>;
}

export function Steps({ items }: { items: readonly (readonly [string, string])[] }) {
  return <ol className="ol">{items.map(([title, text]) => <li key={title}><div><strong>{title}</strong><p>{text}</p></div></li>)}</ol>;
}

export function Cta({ id = "get-in-touch", title, text }: { id?: string; title: string; text: string }) {
  return <section className="cta navy" id={id} aria-labelledby={`${id}-title`}><div className="wrap" data-reveal="">
    <div><h2 id={`${id}-title`}>{title}</h2><p>{text}</p></div>
    <div className="acts"><a className="btn gold" href={routes.contact}>Get in touch</a></div>
  </div></section>;
}

export function SampleBrief({ title, rows, note = "Illustration, not client work" }: { title: string; rows: readonly (readonly [string, string])[]; note?: string }) {
  return <div className="panel"><div className="ph"><span>Sample brief</span><span>{note}</span></div>
    <span className="pt">{title}</span>
    <dl className="rows">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>;
}
