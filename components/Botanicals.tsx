/** Line-drawn botanical art. No photography — nothing here depicts real work. */

export function HeroStem() {
  return (
    <svg className="stem" viewBox="0 0 240 320" fill="none" stroke="#4E5B43" strokeWidth="1.1" strokeLinecap="round">
            <path className="draw" d="M120 312 C120 250 118 200 120 150 C121 120 124 96 126 74"/>
            <path className="draw s2" d="M120 236 C96 230 78 214 70 190 C94 190 114 206 120 236 Z"/>
            <path className="draw s2" d="M122 196 C146 190 166 174 172 150 C148 150 128 166 122 196 Z"/>
            <path className="draw s3" d="M121 160 C99 156 84 142 78 122 C99 122 116 136 121 160 Z"/>
            <g className="bloom" stroke="#4E5B43">
              <ellipse cx="126" cy="60" rx="15" ry="26" transform="rotate(-14 126 60)"/>
              <ellipse cx="126" cy="60" rx="26" ry="15" transform="rotate(-14 126 60)"/>
              <ellipse cx="126" cy="60" rx="22" ry="22"/>
              <circle cx="126" cy="60" r="6" stroke="#C0A198"/>
            </g>
            <g className="bloom" stroke="#C0A198">
              <ellipse cx="176" cy="106" rx="9" ry="16" transform="rotate(24 176 106)"/>
              <ellipse cx="176" cy="106" rx="16" ry="9" transform="rotate(24 176 106)"/>
              <path d="M176 122 C170 148 150 162 124 168" stroke="#4E5B43"/>
            </g>
            <g className="bloom" stroke="#7F8D6C">
              <ellipse cx="66" cy="88" rx="8" ry="14" transform="rotate(-28 66 88)"/>
              <ellipse cx="66" cy="88" rx="14" ry="8" transform="rotate(-28 66 88)"/>
              <path d="M68 100 C76 122 96 136 120 142" stroke="#4E5B43"/>
            </g>
          </svg>
  );
}

export function StudioVase() {
  return (
    <svg width="70%" viewBox="0 0 200 240" fill="none" stroke="#4E5B43" strokeWidth="1" strokeLinecap="round">
            <path d="M62 232 L62 150 Q62 132 78 128 L122 128 Q138 132 138 150 L138 232 Z" stroke="#1B1A18" strokeOpacity="0.35"/>
            <path d="M100 128 L100 84"/>
            <path d="M100 104 C82 100 70 88 66 72 C84 74 96 86 100 104 Z"/>
            <path d="M102 96 C120 92 132 80 136 64 C118 66 106 78 102 96 Z"/>
            <ellipse cx="100" cy="62" rx="12" ry="21" transform="rotate(-10 100 62)"/>
            <ellipse cx="100" cy="62" rx="21" ry="12" transform="rotate(-10 100 62)"/>
            <circle cx="100" cy="62" r="17"/>
            <circle cx="100" cy="62" r="5" stroke="#C0A198"/>
            <path d="M62 168 L138 168" stroke="#1B1A18" strokeOpacity="0.2"/>
          </svg>
  );
}

export function CollectionArt({ index }: { index: number }) {
  const art = [
    <svg width="46%" viewBox="0 0 120 120" fill="none" stroke="#4E5B43" strokeWidth="1" strokeLinecap="round">
                <path d="M60 108 L60 52"/><path d="M60 74 C44 70 34 58 32 44 C48 46 58 60 60 74 Z"/>
                <path d="M62 66 C78 62 88 50 90 36 C74 38 64 52 62 66 Z"/>
                <circle cx="60" cy="34" r="15"/><circle cx="60" cy="34" r="7" stroke="#C0A198"/>
              </svg>,
    <svg width="46%" viewBox="0 0 120 120" fill="none" stroke="#C0A198" strokeWidth="1" strokeLinecap="round">
                <circle cx="44" cy="46" r="13"/><circle cx="74" cy="38" r="10"/><circle cx="66" cy="64" r="8"/>
                <path d="M44 59 L52 108" stroke="#4E5B43"/><path d="M74 48 L60 108" stroke="#4E5B43"/><path d="M66 72 L64 108" stroke="#4E5B43"/>
              </svg>,
    <svg width="46%" viewBox="0 0 120 120" fill="none" stroke="#4E5B43" strokeWidth="1" strokeLinecap="round">
                <path d="M30 108 L30 40 L90 40 L90 108"/><path d="M30 40 C46 26 74 26 90 40" stroke="#7F8D6C"/>
                <path d="M42 40 L42 108" strokeOpacity="0.35"/><path d="M60 30 L60 108" strokeOpacity="0.35"/><path d="M78 40 L78 108" strokeOpacity="0.35"/>
              </svg>,
    <svg width="46%" viewBox="0 0 120 120" fill="none" stroke="#4E5B43" strokeWidth="1" strokeLinecap="round">
                <rect x="26" y="70" width="30" height="38" stroke="#1B1A18" strokeOpacity="0.35"/>
                <path d="M41 70 L41 44"/><circle cx="41" cy="38" r="9" stroke="#C0A198"/>
                <path d="M66 108 L66 56" /><path d="M66 78 C80 74 88 64 90 52 C76 54 68 66 66 78 Z" stroke="#7F8D6C"/>
                <path d="M78 108 L94 108" stroke="#1B1A18" strokeOpacity="0.35"/>
              </svg>,
  ];
  return art[index] ?? art[0];
}

export function CheckMark() {
  return (
    <svg className="done-mark" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                    <circle cx="26" cy="26" r="24"/><path d="M16 27 L23 34 L37 19" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
  );
}
