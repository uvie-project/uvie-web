const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

export function Typewriter({ text, active }: { text: string; active: string }) {
  return (
    <svg viewBox="0 0 560 466" className="machine" aria-hidden="true" fill="none"
      stroke="#2a221d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <defs>
        <linearGradient id="enamel" x2="0" y2="1">
          <stop stopColor="#fa7148" />
          <stop offset=".35" stopColor="#e45532" />
          <stop offset=".9" stopColor="#d63e22" />
          <stop offset="1" stopColor="#bb321c" />
        </linearGradient>
        <linearGradient id="platen" x2="0" y2="1">
          <stop stopColor="#65574b" />
          <stop offset=".35" stopColor="#352f2a" />
          <stop offset="1" stopColor="#171615" />
        </linearGradient>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 5 5 0" strokeWidth="1.1" />
        </pattern>
        <pattern id="rules" width="290" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 0h290" stroke="#a5b5b4" strokeWidth="1.3" />
        </pattern>
        <pattern id="wear" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".66" fill="#4e170c" stroke="none" />
          <circle cx="3" cy="3" r=".44" fill="#ffdfaa" stroke="none" />
        </pattern>
      </defs>
      <ellipse cx="282" cy="432" rx="230" ry="16" fill="url(#hatch)" stroke="none" opacity=".45" />
      <path d="M45 432h471m-424 8h362" strokeWidth="1.25" />
      <g transform="rotate(-3 281 231)">
        <rect x="88" y="401" width="48" height="30" rx="8" fill="#2b2623" />
        <rect x="424" y="401" width="48" height="30" rx="8" fill="#2b2623" />
        <path d="M94 213V155h372v58" fill="#a63b28" />
        <path d="M104 179H45v-12h59m354 12h59v-12h-59" fill="#feeac5" />
        {[26, 502].map((x) => (
          <g key={x} transform={`translate(${x} 147)`}>
            <rect width="32" height="49" rx="8" fill="url(#platen)" />
            {[6, 11, 16, 21, 26].map(i => <path key={i} d={`M${i} 6v37`} stroke="#8c8071" strokeWidth="1.3" />)}
          </g>
        ))}
        <rect x="72" y="145" width="416" height="53" rx="11" fill="url(#platen)" />
        <path d="M91 149 74 105 20 91l-5 10 50 16 11 40Z" fill="#eee2cb" />
        <path d="M11 84q0-6 10-4l37 11q6 3 3 10l-4 10-47-13Z" fill="url(#platen)" />
        <path d="M138 189q8-77-9-162l296-5q14 76 2 167" fill="#d4bea0" />
        <path d="M139 186q7-81-17-166l296-4q22 83 1 170Z" fill="#fffcf0" />
        <path d="M146 178q6-87-10-148l272-4q16 67 2 152Z" fill="url(#rules)" opacity=".85" stroke="none" />
        <path d="M161 21q17 84 11 159" stroke="#d98c79" strokeWidth="1.2" />
        <path d="M375 28l35-1 6 27" stroke="#cfc2ac" strokeWidth="1.3" />
        <text x="288" y="109" textAnchor="middle" stroke="none" fill="#29231e"
          fontSize="49" fontWeight="650" fontStyle="italic" fontFamily="var(--font-heading)">{text}</text>
        <path d="M218 125q57-8 137-6m-90 9q46-5 73-4" stroke="#c5492e" strokeWidth="1.8" />
        <rect x="78" y="168" width="404" height="9" rx="4" fill="#f9e7c1" />
        {[185, 362].map(x => <rect key={x} x={x} y="160" width="16" height="25" rx="4" fill="url(#platen)" />)}
        <path d="M262 186v-33h10l8 10 9-10h10v33" fill="#e2c59a" />
        <path d="M280 161v-16" stroke="#ca4026" />
        <rect x="80" y="187" width="400" height="28" rx="5" fill="#f6e8cb" />
        {Array.from({ length: 77 }, (_, i) => (
          <path key={i} d={`M${90 + i * 5} 188v${i % 5 ? 5 : 11}`} strokeWidth="1.2" />
        ))}
        <path d="M106 204h348q18 0 21 19l29 166v17q0 18-24 18H80q-24 0-24-18v-17l29-166q3-19 21-19Z" fill="#952f1f" strokeWidth="4" />
        <path d="M105 201h350q17 0 20 19l28 161q4 22-17 22H74q-21 0-17-22l28-161q3-19 20-19Z" fill="url(#enamel)" strokeWidth="3.5" />
        <path d="M93 220q2-10 12-10h348m-362 20L69 374m1 15q1 5 10 5h395" stroke="#ffb28a" strokeWidth="3" />
        <path d="M80 408h397m-9-132 22 107q1 9-9 10" stroke="#862718" />
        <path d="M98 215h363l11 59H88Z" fill="url(#wear)" stroke="none" opacity=".45" />
        <path d="M94 260h372" stroke="#812815" />
        <path d="M97 263h366" stroke="#f28057" strokeWidth="1.4" />
        <text x="280" y="245" fontFamily="var(--font-sans)" fontWeight="700" fontSize="34" letterSpacing="-2" textAnchor="middle" fill="#fff7dc" stroke="#862718" strokeWidth="4" paintOrder="stroke">uvie</text>
        {[125, 382].map(x => <g key={x} transform={`translate(${x} 225)`}>
          <path d="M0 0h52M-1 6h53M-2 12h54" stroke="#792616" strokeWidth="3" />
          <path d="M0 2h52M-1 8h53M-2 14h54" stroke="#ff9664" strokeWidth="1" />
        </g>)}
        <path d="M117 270h326q11 0 13 13l17 93q1 10-12 10H99q-13 0-12-10l17-93q2-13 13-13Z" fill="#312c26" />
        <path d="M117 274h326l22 106H95Z" fill="url(#hatch)" stroke="#716150" />
        {rows.map((row, j) => row.split("").map((letter, i) => {
          const down = letter === active;
          const x = 280 + (i - (row.length - 1) / 2) * (33 + j * 2);
          return (
            <g key={letter} transform={`translate(${x} ${286 + j * 30 + (down ? 4 : 0)})`}>
              <ellipse cy="4" rx="14.5" ry="13" fill="#928877" />
              <ellipse rx="14.5" ry="12.5" fill={down ? "#f8794e" : "#fff1cd"} strokeWidth="1.8" />
              <text y="4" textAnchor="middle" stroke="none" fill="#29231e" fontSize="12" fontWeight="700">{letter}</text>
            </g>
          );
        }))}
        <rect x="165" y="364" width="230" height="19" rx="7" fill="#b09a7a" />
        <rect x="165" y="362" width="230" height="15" rx="6" fill="#fff1cd" />
        {[117, 404].map(x => <rect key={x} x={x} y="362" width="39" height="17" rx="5" fill="#e65a34" />)}
        <path d="M107 72 78 59m39-5L98 25m-4 59-23-1m383-17 27-25m-21 41 39-8m-34 25 20 5"
          stroke="var(--primary)" strokeWidth="4" />
      </g>
    </svg>
  );
}
