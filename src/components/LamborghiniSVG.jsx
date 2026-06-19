import React from 'react';

export function LamborghiniSVG({ partsUnlocked, accentColor = '#FF8C00' }) {
  const u  = id => partsUnlocked >= id;
  const c  = (id, on, off = '#2a2d35') => u(id) ? on : off;
  const sk = (id, on = 'rgba(255,255,255,0.15)', off = '#3a3d45') => u(id) ? on : off;

  const Wheel = ({ cx, cy, pid }) => {
    const on = u(pid);
    const spokes = [0, 60, 120, 180, 240, 300].map(a => {
      const r = (a * Math.PI) / 180;
      return (
        <line key={a}
          x1={cx + Math.cos(r) * 20} y1={cy + Math.sin(r) * 20}
          x2={cx + Math.cos(r) * 40} y2={cy + Math.sin(r) * 40}
          stroke="#777" strokeWidth="4" strokeLinecap="round" />
      );
    });
    return (
      <>
        <circle cx={cx} cy={cy} r={58} fill={c(pid, '#111')} stroke={sk(pid)} strokeWidth="2" />
        <circle cx={cx} cy={cy} r={43} fill={c(pid, '#888', '#2a2d35')} stroke={sk(pid)} strokeWidth="1" />
        <circle cx={cx} cy={cy} r={24} fill={c(pid, '#111', '#2a2d35')} />
        {on && spokes}
        <circle cx={cx} cy={cy} r={10} fill={c(pid, '#bbb', '#3a3d45')} />
      </>
    );
  };

  return (
    <svg
      viewBox="0 0 800 260"
      style={{ width: '100%', display: 'block', margin: '4px 0' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bodyG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accentColor} />
          <stop offset="100%" stopColor="#c86000" />
        </linearGradient>
        <linearGradient id="hoodG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accentColor} />
          <stop offset="100%" stopColor="#b05500" />
        </linearGradient>
      </defs>

      {/* Shadow */}
      <ellipse cx="398" cy="242" rx="305" ry="10" fill="rgba(0,0,0,0.5)" />

      {/* Wheels behind body */}
      <Wheel cx={170} cy={210} pid={4} />
      <Wheel cx={590} cy={210} pid={6} />

      {/* ── Part 1: Body ── */}
      <path d="M 62,210 L 60,176 L 67,144 L 130,114 L 224,82 L 256,62 L 306,28
               L 322,20 L 434,16 L 476,28 L 528,62 L 572,94 L 614,120
               L 648,146 L 664,174 L 672,210
               L 659,210 Q 590,154 520,210 L 228,210 Q 170,154 103,210 Z"
        fill={c(1, 'url(#bodyG)')} stroke={sk(1)} strokeWidth="2" />

      {/* ── Part 16: Side skirts ── */}
      <path d="M 103,198 L 108,187 L 520,187 L 525,198 L 520,210 L 103,210 Z"
        fill={c(16, '#1a1a1a')} stroke={sk(16)} strokeWidth="1.5" />

      {/* ── Part 2: Front bumper ── */}
      <path d="M 60,176 L 67,144 L 82,152 L 76,182 Z"
        fill={c(2, '#1a1a1a')} stroke={sk(2)} strokeWidth="1.5" />
      <rect x="58" y="202" width="62" height="8" rx="3"
        fill={c(2, '#1a1a1a')} stroke={sk(2)} strokeWidth="1" />

      {/* ── Part 8: Hood ── */}
      <path d="M 67,144 L 130,114 L 224,82 L 256,62 L 300,30
               L 306,28 L 312,34 L 266,68 L 234,88 L 140,122 L 82,152 Z"
        fill={c(8, 'url(#hoodG)')} stroke={sk(8)} strokeWidth="1.5" />

      {/* ── Part 9: Driver door ── */}
      <path d="M 322,20 L 335,22 L 338,196 L 438,196 L 442,24 L 434,16 Z"
        fill={c(9, '#e07800')} stroke={sk(9)} strokeWidth="1.5" />

      {/* ── Part 10: Passenger door ── */}
      <path d="M 442,24 L 455,28 L 457,162 L 524,164 L 530,66 L 528,62 L 476,28 Z"
        fill={c(10, '#e07800')} stroke={sk(10)} strokeWidth="1.5" />

      {/* ── Part 11: Windshield ── */}
      <path d="M 306,28 L 322,20 L 434,16 L 442,24 L 436,30 L 430,22 L 325,26 L 310,34 Z"
        fill={c(11, 'rgba(135,206,235,0.85)', 'rgba(40,50,70,0.6)')}
        stroke={sk(11, 'rgba(56,189,248,0.5)')} strokeWidth="1.5" />

      {/* ── Part 12: Roof ── */}
      <path d="M 322,20 L 328,12 L 436,8 L 434,16 Z"
        fill={c(12, '#b86000')} stroke={sk(12)} strokeWidth="1.5" />

      {/* ── Part 13: Rear engine window ── */}
      <path d="M 442,24 L 476,28 L 528,62 L 530,66 L 457,162 L 455,108 L 465,54 Z"
        fill={c(13, 'rgba(135,206,235,0.75)', 'rgba(40,50,70,0.5)')}
        stroke={sk(13, 'rgba(56,189,248,0.45)')} strokeWidth="1.5" />

      {/* ── Part 3: Rear bumper ── */}
      <path d="M 664,174 L 672,210 L 657,210 L 652,188 Z"
        fill={c(3, '#1a1a1a')} stroke={sk(3)} strokeWidth="1.5" />
      <rect x="555" y="202" width="80" height="8" rx="3"
        fill={c(3, '#1a1a1a')} stroke={sk(3)} strokeWidth="1" />

      {/* ── Part 17: Rear spoiler ── */}
      <path d="M 472,6 L 610,6 L 610,0 L 580,-6 L 500,-6 Z"
        fill={c(17, '#1a1a1a')} stroke={sk(17)} strokeWidth="1.5" />
      <rect x="480" y="-6" width="7" height="22" rx="2"
        fill={c(17, '#1a1a1a', '#2a2d35')} stroke={sk(17)} strokeWidth="1" />
      <rect x="594" y="-6" width="7" height="22" rx="2"
        fill={c(17, '#1a1a1a', '#2a2d35')} stroke={sk(17)} strokeWidth="1" />

      {/* ── Part 18: Mirror ── */}
      <path d="M 290,34 L 304,28 L 306,40 L 292,48 Z"
        fill={c(18, '#1a1a1a')} stroke={sk(18)} strokeWidth="1" />

      {/* ── Part 14: Headlights ── */}
      <path d="M 67,144 L 130,114 L 134,122 L 82,152 Z"
        fill={c(14, '#FADB3F', '#2a2d35')}
        stroke={sk(14, 'rgba(250,219,63,0.5)')} strokeWidth="1.5" />
      {u(14) && <circle cx="76" cy="148" r="5" fill="rgba(255,248,120,0.95)" />}

      {/* ── Part 15: Taillights ── */}
      <path d="M 666,172 L 664,146 L 650,136 L 644,162 L 658,170 Z"
        fill={c(15, '#EF4444', '#2a2d35')}
        stroke={sk(15, 'rgba(239,68,68,0.5)')} strokeWidth="1.5" />
      {u(15) && <ellipse cx="654" cy="156" rx="4" ry="8" fill="rgba(255,120,120,0.9)" />}

      {/* ── Part 19: Exhausts ── */}
      <circle cx="628" cy="212" r="9" fill={c(19, '#888')} stroke={sk(19, '#555')} strokeWidth="2" />
      <circle cx="644" cy="212" r="9" fill={c(19, '#888')} stroke={sk(19, '#555')} strokeWidth="2" />
      {u(19) && (
        <>
          <circle cx="628" cy="212" r="4.5" fill="#333" />
          <circle cx="644" cy="212" r="4.5" fill="#333" />
          <circle cx="628" cy="212" r="2"   fill="#111" />
          <circle cx="644" cy="212" r="2"   fill="#111" />
        </>
      )}

      {/* ── Part 20: V10 Engine ── */}
      {u(20) && (
        <>
          <rect x="464" y="70" width="48" height="8" rx="2" fill="#b91c1c" />
          {[0, 1, 2, 3, 4].map(i => (
            <rect key={i} x={468 + i * 9} y={60} width="6" height="12" rx="1"
              fill={i % 2 === 0 ? '#ef4444' : '#b91c1c'} />
          ))}
          <text x="462" y="57" fontSize="8" fontWeight="bold" fill="#FADB3F">V10 640HP ⚡</text>
        </>
      )}
      {!u(20) && (
        <rect x="464" y="60" width="48" height="20" rx="2" fill="rgba(30,36,50,0.6)" />
      )}

      {/* Right-side tyre depth */}
      {u(5) && <circle cx="162" cy="216" r="52" fill="rgba(0,0,0,0.35)" />}
      {u(7) && <circle cx="583" cy="216" r="52" fill="rgba(0,0,0,0.35)" />}

      {/* Door handle */}
      <rect x="406" y="138" width="20" height="6" rx="3"
        fill={(u(9) || u(10)) ? '#daa520' : '#3a3d45'} />
    </svg>
  );
}

export default LamborghiniSVG;
