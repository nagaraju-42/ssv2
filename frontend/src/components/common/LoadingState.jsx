export function LoadingState({ label = 'Loading...' }) {
  return (
    <div className="loading-state">
      <div className="loading-dot" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
