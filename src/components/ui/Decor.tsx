/** Decorative botanical SVGs. Always aria-hidden; never carry content. */

export function LeafSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" className={className}>
      <path d="M10 190C60 140 110 110 190 100" stroke="#6BBF3A" strokeWidth="3" fill="none" />
      <path d="M60 150c-10-40 10-70 50-80-5 40-20 65-50 80Z" fill="#3E9B3F" />
      <path d="M110 118c5-40 35-60 75-55-15 35-40 55-75 55Z" fill="#6BBF3A" />
      <path d="M40 170c-35-15-45-45-30-80 25 25 35 50 30 80Z" fill="#2E7D32" />
    </svg>
  );
}

/** Black cumin (Nigella sativa) flower: pale blue petals with a green seed head. */
export function NigellaFlower({ className }: { className?: string }) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={className}>
      <g transform="translate(50 50)">
        {petals.map((deg) => (
          <path
            key={deg}
            transform={`rotate(${deg})`}
            d="M0 -6C9 -16 9 -34 0 -44C-9 -34 -9 -16 0 -6Z"
            fill="#9FB8F0"
            stroke="#6F8FD8"
            strokeWidth="1"
          />
        ))}
        {petals.map((deg) => (
          <path
            key={`f${deg}`}
            transform={`rotate(${deg + 22.5})`}
            d="M0 -4L0 -22"
            stroke="#3E5FA8"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        ))}
        <circle r="7" fill="#3E9B3F" />
        <circle r="3" fill="#6BBF3A" />
      </g>
    </svg>
  );
}
