export default function ProgressRing({ progress }) {
  const r = 22
  const circumference = 2 * Math.PI * r

  return (
    <svg width="52" height="52" viewBox="0 0 52 52" aria-label={`${progress}% complete`}>
      <circle
        cx="26" cy="26" r={r}
        fill="none"
        stroke="#E1E0D8"
        strokeWidth="4"
      />
      <circle
        cx="26" cy="26" r={r}
        fill="none"
        stroke="#7F77DD"
        strokeWidth="4"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress / 100)}
        strokeLinecap="round"
        transform="rotate(-90 26 26)"
        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
      />
      <text
        x="26" y="30"
        textAnchor="middle"
        style={{ fontSize: 12, fontWeight: 600, fill: '#7F77DD', fontFamily: 'inherit' }}
      >
        {progress}%
      </text>
    </svg>
  )
}
