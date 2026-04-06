export function MetricCard({ label, value, hint }) {
  return (
    <article className="metric-card">
      <p className="muted-text">{label}</p>
      <strong>{value}</strong>
      {hint ? <span>{hint}</span> : null}
    </article>
  )
}
