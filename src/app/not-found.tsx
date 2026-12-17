import { routes } from "@/config/site";

export default function NotFound() {
  return <section className="notfound" aria-labelledby="nf-title"><div className="wrap">
    <h1 id="nf-title">We couldn’t find that page</h1>
    <p className="lede">The link may be out of date. These will get you back on track.</p>
    <div className="acts"><a className="btn primary" href={routes.home}>Go to the home page</a><a className="btn outline" href={routes.map}>See all pages</a></div>
  </div></section>;
}
