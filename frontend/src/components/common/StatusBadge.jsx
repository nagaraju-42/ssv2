import { formatStatus } from '../../utils/formatters'

export function StatusBadge({ status }) {
  return (
    <span className={`status-badge status-${status?.toLowerCase()}`}>
      {formatStatus(status)}
    </span>
  )
}
