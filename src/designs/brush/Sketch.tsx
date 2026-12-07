// Small hand-drawn shapes for design 2.

/** Three short strokes that fan up and to the left, like a spark beside an icon or a heading. */
export function Spark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 20H4M14.3 14.3 8.7 8.7M20 12V4" />
    </svg>
  )
}

/** A line drawing of mountains above water. */
export function Mountains({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 130"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M0 98 58 54l34 24 56-54 52 46 40-22 62 44 98-14" />
      <path d="m148 24 10 26 12-8 14 20M58 54l10 18M240 48l8 16" />
      <path d="M210 92l56-40 38 26 44-30 52 34" />
      <path d="M0 112q100-12 200-2t200-8M40 122q100-9 180-3t180-5" />
    </svg>
  )
}
