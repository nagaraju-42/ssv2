export function SkeletonCard({ type = 'default', count = 1 }) {
  const cards = Array.from({ length: count }, (_, i) => i)

  if (type === 'store') {
    return cards.map((i) => (
      <div key={i} className="skeleton-card" style={{ borderTop: '4px solid rgba(255,107,53,0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="skeleton skeleton-line narrow" style={{ height: '10px' }} />
          <div className="skeleton skeleton-badge" />
        </div>
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-line wide" style={{ height: '12px' }} />
        <div className="skeleton skeleton-line medium" style={{ height: '10px' }} />
        <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
          <div className="skeleton" style={{ flex: 1, height: '38px', borderRadius: '999px' }} />
          <div className="skeleton" style={{ flex: 1, height: '38px', borderRadius: '999px' }} />
        </div>
      </div>
    ))
  }

  if (type === 'menu') {
    return cards.map((i) => (
      <div key={i} className="skeleton-card" style={{ minHeight: '13rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div className="skeleton skeleton-line narrow" style={{ height: '10px', width: '40px' }} />
          <div className="skeleton skeleton-badge" style={{ width: '80px' }} />
        </div>
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-line full" style={{ height: '12px' }} />
        <div className="skeleton skeleton-line wide" style={{ height: '12px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
          <div className="skeleton skeleton-line" style={{ width: '64px', height: '18px' }} />
          <div className="skeleton" style={{ width: '90px', height: '34px', borderRadius: '999px' }} />
        </div>
      </div>
    ))
  }

  if (type === 'metric') {
    return cards.map((i) => (
      <div key={i} className="skeleton-card" style={{ borderRadius: '14px', minHeight: '90px' }}>
        <div className="skeleton skeleton-line narrow" style={{ height: '10px' }} />
        <div className="skeleton" style={{ height: '32px', width: '60px', marginTop: '4px' }} />
        <div className="skeleton skeleton-line medium" style={{ height: '10px' }} />
      </div>
    ))
  }

  if (type === 'order') {
    return cards.map((i) => (
      <div key={i} className="skeleton-card" style={{ gridColumn: '1 / -1' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
          <div style={{ flex: 1, display: 'grid', gap: '8px' }}>
            <div className="skeleton skeleton-line narrow" style={{ height: '10px' }} />
            <div className="skeleton skeleton-title" />
          </div>
          <div className="skeleton skeleton-badge" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', padding: '12px', background: 'var(--surface-tint)', borderRadius: '10px' }}>
          {[1,2,3,4].map((j) => (
            <div key={j} style={{ display: 'grid', gap: '6px' }}>
              <div className="skeleton skeleton-line narrow" style={{ height: '10px' }} />
              <div className="skeleton skeleton-line medium" style={{ height: '13px' }} />
            </div>
          ))}
        </div>
        <div className="skeleton skeleton-block" style={{ height: '56px', borderRadius: '10px' }} />
      </div>
    ))
  }

  return cards.map((i) => (
    <div key={i} className="skeleton-card">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-line wide" />
      <div className="skeleton skeleton-line medium" />
    </div>
  ))
}
