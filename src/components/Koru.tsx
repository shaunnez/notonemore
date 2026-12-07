/** A decorative koru pattern: three curls that grow from one stem. */
export function Koru({ className }: { className?: string }) {
  const curl = 'M0 0 C 30 -6 52 -30 44 -52 C 38 -68 16 -70 10 -55 C 6 -44 16 -36 24 -42'
  return (
    <svg
      viewBox="0 0 240 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M0 96 C 80 96 170 92 240 70" />
      <path d={curl} transform="translate(60 96)" />
      <path d={curl} transform="translate(120 94) scale(1.15)" />
      <path d={curl} transform="translate(185 86) scale(0.8)" />
    </svg>
  )
}
