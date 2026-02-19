export function KycBadge({ level }: { level: number }) {
  const label =
    level >= 2 ? 'Verified' : level === 1 ? 'KYC Level 1' : 'Unverified'

  const styles =
    level >= 2
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : level === 1
      ? 'bg-blue-50 text-blue-700 border-blue-200'
      : 'bg-gray-100 text-gray-600 border-gray-200'

  return (
    <span
      className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${styles}`}
    >
      {label}
    </span>
  )
}