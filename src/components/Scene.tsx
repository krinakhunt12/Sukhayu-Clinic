/* Original vector illustrations used as "photos". Replace with real images by passing `src`. */
import React from "react";

export type SceneName =
  | "heart" | "brain" | "child" | "bone" | "tooth" | "family" | "skin" | "lab"
  | "building" | "reception" | "calendar" | "room" | "team" | "event" | "doctor";

type Look = { skin: string; hair: string; style: "short" | "long" | "bun" | "curly"; glasses?: boolean; beard?: boolean; accent?: string };

export const looks: Record<string, Look> = {
  "dr-aarav-mehta": { skin: "#e0ac84", hair: "#2a2220", style: "short", glasses: true },
  "dr-nisha-kapoor": { skin: "#d79a73", hair: "#1f1a1a", style: "long", accent: "#7c6bd6" },
  "dr-riya-shah": { skin: "#e6b890", hair: "#3a2a22", style: "bun", accent: "#ff8fab" },
  "dr-karan-patel": { skin: "#c98b62", hair: "#1e1b1b", style: "short", beard: true, accent: "#3b7ddd" },
  "dr-meera-joshi": { skin: "#dba57d", hair: "#2b1d18", style: "long", glasses: true, accent: "#1fb5a3" },
  "dr-anjali-desai": { skin: "#e3b08a", hair: "#3b2a20", style: "curly", accent: "#e05fa0" },
  "dr-vikram-rao": { skin: "#b97a52", hair: "#1a1616", style: "short", glasses: true, beard: true, accent: "#f09a3e" },
  "dr-sana-qureshi": { skin: "#d9a27a", hair: "#241c1c", style: "bun", glasses: true, accent: "#2fb27e" },
  nurse: { skin: "#e8b895", hair: "#4a3326", style: "bun", accent: "#0f9d8c" },
  nurse2: { skin: "#c68a62", hair: "#1c1818", style: "short", accent: "#5b6ee1" },
  receptionist: { skin: "#dca77f", hair: "#2d211b", style: "long", accent: "#0f9d8c" },
  author: { skin: "#dfae88", hair: "#2a2220", style: "short", accent: "#0f9d8c" },
};

function Bg({ hue: raw }: { hue: number }) {
  const hue = 150 + (raw % 45);
  return (
    <>
      <defs>
        <linearGradient id={`bg${hue}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${hue} 55% 93%)`} />
          <stop offset="1" stopColor={`hsl(${hue + 12} 48% 72%)`} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#bg${hue})`} />
      <g className="float-a"><circle cx="60" cy="60" r="52" fill="#fff" opacity=".3" /></g>
      <g className="float-b"><circle cx="350" cy="250" r="72" fill="#fff" opacity=".22" /></g>
      <g className="float-a"><circle cx="345" cy="55" r="24" fill="#ffb199" opacity=".55" /></g>
      <g className="float-b"><circle cx="45" cy="245" r="28" fill="#fff" opacity=".28" /></g>
      {[[120, 40], [300, 110], [80, 160], [330, 190], [220, 30]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#fff" className="twinkle" style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
    </>
  );
}

/* ---------- Avatar (doctor portrait) ---------- */
export function AvatarG({ look, x = 200, y = 115, s = 1 }: { look: Look; x?: number; y?: number; s?: number }) {
  const acc = look.accent ?? "#0f9d8c";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {look.style === "long" && <path d="M-44 -6 C-52 -64 52 -64 44 -6 L52 78 L-52 78 Z" fill={look.hair} />}
      <path d="M-98 200 C-98 112 -62 68 0 68 C62 68 98 112 98 200 Z" fill="#fff" />
      <path d="M-98 200 C-98 112 -62 68 0 68 C-40 90 -60 130 -62 200 Z" fill="#000" opacity=".05" />
      <path d="M-24 66 L0 124 L24 66 Z" fill={acc} />
      <path d="M-34 62 L0 134 L-50 200 L-74 200 L-62 100 Z" fill="#eef3f8" />
      <path d="M34 62 L0 134 L50 200 L74 200 L62 100 Z" fill="#eef3f8" />
      <rect x="-14" y="30" width="28" height="42" rx="12" fill={look.skin} />
      <rect x="-14" y="30" width="28" height="42" rx="12" fill="#000" opacity=".1" />
      {look.style === "curly" && [[-32, -30], [-16, -46], [6, -50], [28, -40], [40, -18], [-42, -8], [42, 4]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="17" fill={look.hair} />)}
      {look.style === "bun" && <circle cx="0" cy="-60" r="17" fill={look.hair} />}
      <ellipse cx="0" cy="0" rx="37" ry="42" fill={look.skin} />
      <ellipse cx="-38" cy="2" rx="6" ry="9" fill={look.skin} /><ellipse cx="38" cy="2" rx="6" ry="9" fill={look.skin} />
      {look.beard && <path d="M-36 6 C-36 54 36 54 36 6 C30 32 -30 32 -36 6 Z" fill={look.hair} />}
      <path d="M-40 -8 C-44 -50 -10 -60 4 -57 C36 -56 46 -34 40 -6 C34 -26 18 -34 0 -32 C-18 -32 -32 -24 -40 -8 Z" fill={look.hair} />
      <g className="blink"><circle cx="-15" cy="-2" r="3.4" fill="#2b2b2b" /><circle cx="15" cy="-2" r="3.4" fill="#2b2b2b" /></g>
      <path d="M-22 -13 Q-15 -17 -8 -13 M8 -13 Q15 -17 22 -13" stroke={look.hair} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M-11 19 Q0 29 11 19" stroke="#9a4b3c" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="-24" cy="12" r="6" fill="#ff7a8a" opacity=".22" /><circle cx="24" cy="12" r="6" fill="#ff7a8a" opacity=".22" />
      {look.glasses && (
        <g stroke="#27324a" strokeWidth="2.6" fill="#fff" fillOpacity=".15">
          <circle cx="-15" cy="-2" r="12" /><circle cx="15" cy="-2" r="12" /><path d="M-3 -2 H3" />
        </g>
      )}
      <path d="M-36 74 C-44 128 -22 158 0 158 C22 158 44 128 36 74" fill="none" stroke="#3a4a63" strokeWidth="5" strokeLinecap="round" />
      <circle cx="0" cy="160" r="10" fill="#aebfd6" stroke="#3a4a63" strokeWidth="3" />
      <rect x="40" y="130" width="34" height="18" rx="3" fill="#fff" stroke="#cfd8e6" /><rect x="45" y="136" width="14" height="3" fill={acc} /><rect x="45" y="141" width="22" height="2.5" fill="#cfd8e6" />
    </g>
  );
}

/* ---------- Subjects ---------- */
const HEART = "M200 232 C118 172 108 112 154 90 C180 79 200 100 200 114 C200 100 220 79 246 90 C292 112 282 172 200 232 Z";

function Plus({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g className="twinkle" style={{ animationDelay: `${delay}s` }} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-9" width="6" height="18" rx="2" fill="#fff" /><rect x="-9" y="-3" width="18" height="6" rx="2" fill="#fff" />
    </g>
  );
}

const subjects: Record<Exclude<SceneName, "doctor" | "team">, () => React.ReactNode> = {
  heart: () => (
    <>
      <g className="float-b"><g className="beat">
        <path d={HEART} fill="#ff5d73" /><path d="M154 100 C170 92 188 100 192 116" stroke="#fff" strokeOpacity=".55" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g></g>
      <polyline className="ecg" pathLength={1} points="80,160 145,160 165,126 185,196 207,104 226,172 243,160 320,160" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Plus x={90} y={90} /><Plus x={315} y={95} s={.8} delay={1} /><Plus x={310} y={220} s={1.1} delay={2} />
    </>
  ),
  brain: () => (
    <>
      <g className="float-a">
        <path d="M200 92 C168 68 116 84 116 128 C98 138 98 176 120 186 C122 214 166 228 188 206 L188 100 Z" fill="#ff9db6" />
        <path d="M200 92 C232 68 284 84 284 128 C302 138 302 176 280 186 C278 214 234 228 212 206 L212 100 Z" fill="#ffb4c8" />
        <g stroke="#e0708f" strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M140 120 C155 110 165 128 150 138 M138 164 C156 156 170 172 152 184 M170 100 C176 118 164 126 170 140 M255 120 C240 110 230 128 245 138 M260 164 C242 156 228 172 246 184 M230 100 C224 118 236 126 230 140" />
        </g>
      </g>
      {[[90, 80], [320, 90], [78, 210], [330, 220]].map(([x, y], i) => (
        <g key={i}><line x1={x} y1={y} x2="200" y2="150" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeDasharray="4 5" className="dash" /><circle cx={x} cy={y} r="7" fill="#fff" className="pulse-dot" style={{ animationDelay: `${i * .4}s` }} /></g>
      ))}
    </>
  ),
  child: () => (
    <>
      <g className="float-a"><line x1="268" y1="98" x2="236" y2="186" stroke="#fff" strokeWidth="2" /><ellipse cx="270" cy="82" rx="26" ry="32" fill="#ff7a8a" /><path d="M270 114 l-5 8 h10 z" fill="#ff7a8a" /><ellipse cx="260" cy="70" rx="6" ry="10" fill="#fff" opacity=".4" /></g>
      <path d="M150 300 C150 214 170 190 200 190 C230 190 250 214 250 300 Z" fill="#ffd166" />
      <path d="M170 196 L150 250 M230 196 L240 190" stroke="#e8b895" strokeWidth="14" strokeLinecap="round" />
      <circle cx="200" cy="140" r="38" fill="#f0c19e" /><path d="M162 132 C160 92 244 92 238 132 C228 112 176 112 162 132 Z" fill="#5a3b2a" />
      <circle cx="184" cy="144" r="3.5" fill="#2b2b2b" className="blink" /><circle cx="216" cy="144" r="3.5" fill="#2b2b2b" className="blink" />
      <path d="M188 158 Q200 170 212 158" stroke="#b5503f" strokeWidth="3.5" fill="none" strokeLinecap="round" /><circle cx="176" cy="156" r="6" fill="#ff7a8a" opacity=".3" /><circle cx="224" cy="156" r="6" fill="#ff7a8a" opacity=".3" />
      <Plus x={110} y={100} /><Plus x={130} y={220} s={.8} delay={1} />
    </>
  ),
  bone: () => (
    <>
      <g className="float-a"><g transform="rotate(-32 200 150)">
        <rect x="118" y="138" width="164" height="24" rx="12" fill="#fff" />
        {[[120, 136], [120, 164], [280, 136], [280, 164]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="17" fill="#fff" />)}
        <rect x="118" y="154" width="164" height="8" fill="#000" opacity=".05" />
      </g></g>
      <circle cx="200" cy="150" r="40" fill="none" stroke="#ff5d73" strokeWidth="3" className="ring" /><circle cx="200" cy="150" r="40" fill="none" stroke="#ff5d73" strokeWidth="3" className="ring" style={{ animationDelay: "1s" }} />
      <Plus x={100} y={90} /><Plus x={310} y={210} delay={1.2} />
    </>
  ),
  tooth: () => (
    <>
      <g className="float-b"><path d="M156 108 C156 70 196 80 200 94 C204 80 244 70 244 108 C250 150 232 170 230 212 C228 236 212 236 208 210 C205 186 195 186 192 210 C188 236 172 236 170 212 C168 170 150 150 156 108 Z" fill="#fff" /><path d="M170 100 C176 90 190 92 194 100" stroke="#d3efe9" strokeWidth="6" fill="none" strokeLinecap="round" /></g>
      <g className="twinkle"><path d="M262 90 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" fill="#fff" /></g>
      <g className="twinkle" style={{ animationDelay: "1s" }}><path d="M136 190 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" fill="#fff" /></g>
      <g transform="rotate(25 300 200)"><rect x="292" y="150" width="14" height="90" rx="7" fill="#ff8fab" /><rect x="286" y="132" width="26" height="26" rx="5" fill="#fff" /></g>
    </>
  ),
  family: () => (
    <>
      <path d="M92 300 C92 214 130 182 172 182 C214 182 252 214 252 300 Z" fill="#1fb5a3" />
      <path d="M130 120 C120 70 224 70 214 120 L222 180 L122 180 Z" fill="#3a2a22" />
      <circle cx="172" cy="128" r="34" fill="#e6b890" />
      <path d="M140 118 C142 92 204 92 204 118 C196 104 150 104 140 118 Z" fill="#3a2a22" />
      <circle cx="158" cy="132" r="3.3" fill="#2b2b2b" className="blink" /><circle cx="186" cy="132" r="3.3" fill="#2b2b2b" className="blink" /><path d="M162 148 Q172 157 182 148" stroke="#a24b3b" strokeWidth="3" fill="none" strokeLinecap="round" />
      <g className="float-b"><ellipse cx="238" cy="214" rx="50" ry="30" fill="#ffe0ec" transform="rotate(-18 238 214)" /><circle cx="262" cy="190" r="22" fill="#f3c9a8" /><path d="M243 184 C246 166 278 166 281 184 Z" fill="#ff8fab" /><circle cx="255" cy="192" r="2.6" fill="#2b2b2b" /><circle cx="270" cy="192" r="2.6" fill="#2b2b2b" /><path d="M257 200 Q263 205 269 200" stroke="#a24b3b" strokeWidth="2.4" fill="none" strokeLinecap="round" /></g>
      <g className="float-a"><path d="M292 90 c0 -10 14 -12 16 -2 c2 -10 16 -8 16 2 c0 12 -16 22 -16 22 s-16 -10 -16 -22z" fill="#ff5d73" /></g>
      <Plus x={90} y={90} delay={.5} />
    </>
  ),
  skin: () => (
    <>
      <g className="float-a"><circle cx="200" cy="150" r="68" fill="#f3c9a8" />
        <path d="M134 140 C128 70 272 70 266 140 C250 104 150 104 134 140 Z" fill="#7a4a30" />
        <circle cx="170" cy="150" r="17" fill="#8fd694" stroke="#fff" strokeWidth="3" /><circle cx="230" cy="150" r="17" fill="#8fd694" stroke="#fff" strokeWidth="3" />
        <path d="M178 192 Q200 210 222 192" stroke="#b5503f" strokeWidth="4.5" fill="none" strokeLinecap="round" /><circle cx="150" cy="180" r="9" fill="#ff7a8a" opacity=".25" /><circle cx="250" cy="180" r="9" fill="#ff7a8a" opacity=".25" /></g>
      {[[96, 120], [310, 130], [300, 210]].map(([x, y], i) => <path key={i} className="rise" style={{ animationDelay: `${i * .8}s` }} d={`M${x} ${y} c-10 14 -14 22 0 30 c14 -8 10 -16 0 -30z`} fill="#fff" opacity=".85" />)}
      <g className="twinkle"><path d="M104 200 l5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5z" fill="#fff" /></g>
    </>
  ),
  lab: () => (
    <>
      <g className="float-a">
        <path d="M178 84 H222 V132 L262 204 C270 220 258 234 242 234 H158 C142 234 130 220 138 204 L178 132 Z" fill="#fff" fillOpacity=".6" stroke="#fff" strokeWidth="4" />
        <path d="M152 188 H248 L262 204 C270 220 258 234 242 234 H158 C142 234 130 220 138 204 Z" fill="#2fb7a6" className="liquid" />
        <rect x="170" y="76" width="60" height="12" rx="6" fill="#fff" />
        {[[188, 170, 6], [206, 176, 4], [222, 168, 5]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" className="rise" style={{ animationDelay: `${i * .7}s` }} />)}
      </g>
      <g className="float-b"><rect x="84" y="120" width="26" height="96" rx="13" fill="#fff" fillOpacity=".6" stroke="#fff" strokeWidth="3" /><rect x="88" y="170" width="18" height="42" rx="9" fill="#ff7a8a" /></g>
      <g className="float-a"><rect x="292" y="110" width="26" height="106" rx="13" fill="#fff" fillOpacity=".6" stroke="#fff" strokeWidth="3" /><rect x="296" y="150" width="18" height="62" rx="9" fill="#ffd166" /></g>
      <Plus x={310} y={70} delay={.4} />
    </>
  ),
  building: () => (
    <>
      <g className="drift"><ellipse cx="90" cy="60" rx="34" ry="12" fill="#fff" opacity=".7" /><ellipse cx="110" cy="52" rx="22" ry="10" fill="#fff" opacity=".7" /></g>
      <rect x="0" y="236" width="400" height="64" fill="#7bc77e" /><rect x="0" y="262" width="400" height="38" fill="#6fb872" />
      <rect x="104" y="92" width="192" height="146" fill="#fff" /><rect x="94" y="84" width="212" height="18" fill="#123f3c" />
      <rect x="170" y="52" width="60" height="38" rx="4" fill="#0f9d8c" /><rect x="196" y="58" width="8" height="26" fill="#fff" /><rect x="187" y="67" width="26" height="8" fill="#fff" />
      {[0, 1, 2].map((c) => [0, 1].map((r) => <rect key={`${c}${r}`} x={120 + c * 56} y={116 + r * 46} width="36" height="30" rx="3" fill="#cdeee8" className="window" style={{ animationDelay: `${(c + r) * .5}s` }} />))}
      <rect x="182" y="190" width="36" height="48" rx="3" fill="#123f3c" /><rect x="198" y="190" width="2" height="48" fill="#fff" />
      <circle cx="58" cy="210" r="26" fill="#4aa45e" /><rect x="55" y="226" width="6" height="14" fill="#7a5a3a" /><circle cx="346" cy="206" r="30" fill="#4aa45e" /><rect x="343" y="226" width="6" height="14" fill="#7a5a3a" />
    </>
  ),
  reception: () => (
    <>
      <rect x="0" y="210" width="400" height="90" fill="#000" opacity=".06" />
      <g><circle cx="86" cy="80" r="30" fill="#fff" /><circle cx="86" cy="80" r="26" fill="#fff" stroke="#123f3c" strokeWidth="3" /><line x1="86" y1="80" x2="86" y2="62" stroke="#123f3c" strokeWidth="3" strokeLinecap="round" /><line x1="86" y1="80" x2="100" y2="80" stroke="#ff5d73" strokeWidth="3" strokeLinecap="round" className="spin" style={{ transformOrigin: "86px 80px" }} /></g>
      <AvatarG look={looks.receptionist} x={200} y={150} s={0.62} />
      <rect x="90" y="206" width="220" height="64" rx="6" fill="#123f3c" /><rect x="90" y="200" width="220" height="12" rx="4" fill="#fff" />
      <rect x="226" y="164" width="52" height="36" rx="4" fill="#27324a" /><polyline className="ecg" pathLength={1} points="232,184 244,184 250,172 256,194 262,184 272,184" stroke="#6fe3c1" strokeWidth="2.5" fill="none" /><rect x="248" y="200" width="10" height="6" fill="#27324a" />
      <g transform="translate(326 200)"><path d="M0 0 C-30 -30 -18 -60 0 -40 C18 -60 30 -30 0 0Z" fill="#4aa45e" /><rect x="-12" y="0" width="24" height="26" rx="4" fill="#ff8f6b" /></g>
    </>
  ),
  calendar: () => (
    <>
      <g className="float-a">
        <rect x="112" y="64" width="176" height="164" rx="14" fill="#fff" /><path d="M112 78 a14 14 0 0 1 14 -14 H274 a14 14 0 0 1 14 14 V102 H112 Z" fill="#123f3c" />
        <rect x="146" y="52" width="10" height="26" rx="5" fill="#fff" /><rect x="244" y="52" width="10" height="26" rx="5" fill="#fff" />
        {Array.from({ length: 15 }, (_, i) => { const c = i % 5, r = Math.floor(i / 5); const hi = i === 7; return (
          <g key={i}>{hi ? <circle cx={138 + c * 31} cy={126 + r * 32} r="15" fill="#0f9d8c" className="pulse-dot" /> : <rect x={130 + c * 31} y={118 + r * 32} width="16" height="16" rx="4" fill="#e3ecf5" />}
          {hi && <path d={`M${131 + c * 31} ${126 + r * 32} l5 6 l9 -11`} stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />}</g>); })}
      </g>
      <g className="float-b"><circle cx="286" cy="212" r="38" fill="#fff" stroke="#0f9d8c" strokeWidth="6" /><line x1="286" y1="212" x2="286" y2="190" stroke="#123f3c" strokeWidth="4" strokeLinecap="round" /><line x1="286" y1="212" x2="304" y2="212" stroke="#ff5d73" strokeWidth="4" strokeLinecap="round" className="spin" style={{ transformOrigin: "286px 212px" }} /></g>
    </>
  ),
  room: () => (
    <>
      <rect x="0" y="222" width="400" height="78" fill="#000" opacity=".07" />
      <rect x="64" y="52" width="86" height="84" rx="6" fill="#dff5f1" stroke="#fff" strokeWidth="6" /><path d="M107 52 V136 M64 94 H150" stroke="#fff" strokeWidth="4" /><circle cx="128" cy="76" r="9" fill="#ffe07a" className="pulse-dot" />
      <g><rect x="98" y="182" width="170" height="26" rx="8" fill="#fff" /><rect x="98" y="196" width="170" height="12" fill="#0f9d8c" opacity=".5" /><rect x="116" y="208" width="8" height="28" fill="#aebfd6" /><rect x="242" y="208" width="8" height="28" fill="#aebfd6" /><rect x="106" y="166" width="46" height="18" rx="9" fill="#f0f6fb" /></g>
      <g><rect x="292" y="100" width="62" height="46" rx="5" fill="#27324a" /><polyline className="ecg" pathLength={1} points="298,124 310,124 316,110 322,136 328,124 348,124" stroke="#6fe3c1" strokeWidth="2.8" fill="none" /><rect x="318" y="146" width="10" height="70" fill="#aebfd6" /><rect x="300" y="214" width="46" height="8" rx="4" fill="#aebfd6" /></g>
      <path d="M200 40 C200 70 226 80 226 112" stroke="#aebfd6" strokeWidth="5" fill="none" /><ellipse cx="226" cy="120" rx="22" ry="9" fill="#fff" /><path d="M210 124 L242 124 L252 160 L200 160 Z" fill="#ffe07a" opacity=".25" className="window" />
    </>
  ),
  event: () => (
    <>
      <path d="M0 40 Q100 90 200 40 T400 40" stroke="#fff" strokeWidth="3" fill="none" />
      {[40, 100, 160, 220, 280, 340].map((x, i) => <polygon key={x} points={`${x},${44 + (i % 2 ? 12 : 4)} ${x + 20},${44 + (i % 2 ? 12 : 4)} ${x + 10},${72 + (i % 2 ? 12 : 4)}`} fill={["#ff5d73", "#ffd166", "#0f9d8c", "#6fe3c1", "#c19bff", "#ff8f6b"][i]} className="swing" style={{ animationDelay: `${i * .3}s` }} />)}
      <g className="beat"><path d="M200 150 C160 118 150 82 176 70 C190 64 200 76 200 84 C200 76 210 64 224 70 C250 82 240 118 200 150 Z" fill="#ff5d73" /></g>
      {[70, 120, 170, 230, 280, 330].map((x, i) => (
        <g key={x} className="bob" style={{ animationDelay: `${i * .25}s` }}><circle cx={x} cy={218} r="16" fill={["#f0c19e", "#d79a73", "#e6b890", "#c98b62", "#e0ac84", "#dba57d"][i]} /><path d={`M${x - 26} 300 C${x - 26} 246 ${x - 12} 236 ${x} 236 C${x + 12} 236 ${x + 26} 246 ${x + 26} 300 Z`} fill={["#0f9d8c", "#ff8f6b", "#2fb27e", "#7c6bd6", "#ffd166", "#ff5d73"][i]} /></g>
      ))}
    </>
  ),
};

const doctorDefault = "dr-aarav-mehta";

const sceneImages: Partial<Record<SceneName, string>> = {
  heart: "/images/dept-cardiology.jpg",
  brain: "/images/dept-neurology.jpg",
  child: "/images/dept-pediatrics.jpg",
  bone: "/images/dept-orthopedics.jpg",
  tooth: "/images/dept-dentistry.jpg",
  family: "/images/family-birth.jpg",
  skin: "/images/dept-dermatology.jpg",
  lab: "/images/dept-laboratory.jpg",
  building: "/images/building.jpg",
  reception: "/images/reception.jpg",
  calendar: "/images/calendar-booking.jpg",
  room: "/images/consultation-room.jpg",
  team: "/images/medical-team.jpg",
  event: "/images/health-camp.jpg",
};

const doctorImages: Record<string, string> = {
  "dr-aarav-mehta": "/images/doctors/dr-aarav-mehta.jpg",
  "dr-nisha-kapoor": "/images/doctors/dr-nisha-kapoor.jpg",
  "dr-riya-shah": "/images/doctors/dr-riya-shah.jpg",
  "dr-karan-patel": "/images/doctors/dr-karan-patel.jpg",
  "dr-meera-joshi": "/images/doctors/dr-meera-joshi.jpg",
  "dr-anjali-desai": "/images/doctors/dr-anjali-desai.jpg",
  "dr-vikram-rao": "/images/doctors/dr-vikram-rao.jpg",
  "dr-sana-qureshi": "/images/doctors/dr-sana-qureshi.jpg",
};

export default function Scene({
  name, hue = 205, slug, className = "", label, bare = false, src,
}: { name: SceneName; hue?: number; slug?: string; className?: string; label?: string; bare?: boolean; src?: string }) {
  const resolvedSrc = src ?? (name === "doctor" && slug ? doctorImages[slug] : sceneImages[name]);
  if (resolvedSrc) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={resolvedSrc}
        alt={label ?? name}
        loading="lazy"
        className={`h-full w-full object-cover ${name === "doctor" ? "object-top" : "object-center"} ${className}`}
      />
    );
  }
  let body: React.ReactNode;
  if (name === "doctor") body = <AvatarG look={looks[slug ?? doctorDefault] ?? looks[doctorDefault]} x={200} y={118} s={1.12} />;
  else if (name === "team")
    body = (<>
      <AvatarG look={looks["dr-nisha-kapoor"]} x={115} y={140} s={0.56} />
      <AvatarG look={looks["dr-karan-patel"]} x={285} y={140} s={0.56} />
      <AvatarG look={looks["dr-riya-shah"]} x={200} y={120} s={0.7} />
    </>);
  else body = subjects[name]();

  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio={bare ? "xMidYMid meet" : "xMidYMid slice"} className={`block h-full w-full ${className}`} role="img" aria-label={label ?? name}>
      {!bare && <Bg hue={hue} />}
      {body}
    </svg>
  );
}
