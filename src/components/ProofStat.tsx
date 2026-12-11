interface ProofStatProps {
  value: string
  label: string
}

export default function ProofStat({ value, label }: ProofStatProps) {
  return (
    <li className="proof-stat">
      <span className="proof-stat-value">{value}</span>
      <span className="proof-stat-label">{label}</span>
    </li>
  )
}
