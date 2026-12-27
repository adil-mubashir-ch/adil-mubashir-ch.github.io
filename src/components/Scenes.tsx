// Small flat illustrations for the prints on the home page.

export function ShrinkScene() {
  const big = ['#2f7fd1', '#4a9fe8', '#8fc7f5', '#4a9fe8', '#8fc7f5', '#2f7fd1', '#4a9fe8', '#d9a6dd', '#4a9fe8', '#8fc7f5', '#d9a6dd', '#2f7fd1', '#d9a6dd', '#4a9fe8', '#2f7fd1', '#8fc7f5']
  return (
    <svg viewBox="0 0 200 240" aria-hidden="true">
      <rect width="200" height="240" fill="#1b2a55" />
      <path d="M40 128L82 184h36l42-56z" fill="#2c3f78" />
      {big.map((c, i) => <rect key={i} x={40 + (i % 4) * 31} y={16 + Math.floor(i / 4) * 28} width="27" height="24" rx="4" fill={c} />)}
      <g fill="#f5c22f"><rect x="82" y="184" width="16" height="16" rx="3" /><rect x="102" y="184" width="16" height="16" rx="3" /><rect x="82" y="204" width="16" height="16" rx="3" /></g>
      <rect x="102" y="204" width="16" height="16" rx="3" fill="#e4628c" />
    </svg>
  )
}

export function DogScene() {
  return (
    <svg viewBox="0 0 200 240" aria-hidden="true">
      <rect width="200" height="240" fill="#f9d45c" />
      <circle cx="152" cy="52" r="24" fill="#fff3c4" />
      <path d="M0 176Q60 150 120 166T200 158V240H0z" fill="#7fae3c" />
      <path d="M0 206Q80 186 200 204V240H0z" fill="#5c8a2c" />
      <g fill="none" stroke="#16264a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M68 128L54 156 66 186" /><path d="M136 128L124 156 138 184" />
      </g>
      <g fill="none" stroke="#33497f" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M80 128L92 158 82 192" /><path d="M148 128L162 156 152 190" />
      </g>
      <rect x="48" y="102" width="112" height="32" rx="13" fill="#e8edf6" />
      <rect x="48" y="118" width="112" height="16" rx="8" fill="#bcc7dd" />
      <rect x="150" y="82" width="36" height="30" rx="9" fill="#e8edf6" /><rect x="170" y="90" width="16" height="12" rx="4" fill="#16264a" />
      <path d="M50 108Q34 102 32 84" fill="none" stroke="#bcc7dd" strokeWidth="7" strokeLinecap="round" />
      <g fill="#c9922a"><rect x="78" y="94" width="5" height="9" /><rect x="90" y="94" width="5" height="9" /><rect x="102" y="94" width="5" height="9" /><rect x="114" y="94" width="5" height="9" /></g>
      <rect x="70" y="72" width="56" height="24" rx="4" fill="#16264a" /><rect x="78" y="78" width="22" height="12" rx="2" fill="#8fa3cf" /><circle cx="114" cy="84" r="4" fill="#e4628c" />
    </svg>
  )
}
