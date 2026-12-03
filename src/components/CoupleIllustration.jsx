const HEART = "M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.8 6.5 4.8c2 0 3.7 1.1 5.5 3.2 1.8-2.1 3.5-3.2 5.5-3.2 3.5 0 5.6 3.5 4.1 6.9C19.5 16.4 12 21 12 21z";

// Decorative animated illustration (hidden from screen readers).
export default function CoupleIllustration() {
  return (
    <svg className="couple" viewBox="0 0 320 300" aria-hidden="true" focusable="false">
      <circle className="halo" cx="160" cy="170" r="128" />
      <ellipse cx="160" cy="288" rx="95" ry="8" fill="currentColor" opacity=".12" />
      <g className="bob">
        <rect x="102" y="228" width="16" height="50" rx="6" fill="#E9DFC4" />
        <rect x="124" y="228" width="16" height="50" rx="6" fill="#E9DFC4" />
        <path d="M96 108q24-10 48 0l8 124h-64z" fill="#1F5A4C" />
        <path d="M120 112v118" stroke="#E0BA6A" strokeWidth="2" />
        <path d="M142 118q14 24 20 46" stroke="#1F5A4C" strokeWidth="10" strokeLinecap="round" fill="none" />
        <circle cx="120" cy="84" r="19" fill="#C68E6B" />
        <path d="M100 82a20 20 0 0 1 40 0q-20-12-40 0z" fill="#1b1b1b" />
        <g className="veil"><path d="M176 92a24 26 0 0 1 48 0q4 44 16 76q-40 8-80 0q12-32 16-76z" fill="#B8506A" opacity=".92" /></g>
        <path d="M180 114q20-10 40 0l26 164h-92z" fill="#C9607A" stroke="#E0BA6A" strokeWidth="2" />
        <path d="M182 120q-10 24-20 44" stroke="#A63F59" strokeWidth="10" strokeLinecap="round" fill="none" />
        <circle cx="200" cy="88" r="15" fill="#D9A27C" />
        <circle cx="200" cy="72" r="2.5" fill="#E0BA6A" />
        <circle cx="162" cy="166" r="6" fill="#D9A27C" />
      </g>
      {[[142, 40, 0.9, 0, "var(--rose)"], [176, 50, 0.6, 1.3, "var(--rose)"], [120, 52, 0.5, 2.6, "var(--gold)"]].map(([x, y, s, d, f], i) => (
        <g className="fh" style={{ animationDelay: `${d}s` }} key={i}>
          <path d={HEART} transform={`translate(${x} ${y}) scale(${s})`} fill={f} />
        </g>
      ))}
    </svg>
  );
}
