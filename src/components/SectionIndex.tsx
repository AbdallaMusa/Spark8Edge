export function SectionIndex({ items }: { items: readonly (readonly [string, string])[] }) {
  return <nav className="section-index" aria-label="On this page">
    <p aria-hidden="true">On this page</p>
    <ul>{items.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
  </nav>;
}
