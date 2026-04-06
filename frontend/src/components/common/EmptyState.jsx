export function EmptyState({ title, description, action }) {
  return (
    <div className="empty-state">
      <div style={{ fontSize: '2.5rem', lineHeight: 1, filter: 'grayscale(0.2)' }}>🥐</div>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </div>
  )
}
