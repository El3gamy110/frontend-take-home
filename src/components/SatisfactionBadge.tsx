import React from 'react';

export function SatisfactionBadge({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`} style={{ width: '90px', height: '90px' }}>
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md text-indigo-700">
        {/* Scalloped edge background */}
        <path
          fill="currentColor"
          d="M50 2.5
             C54.5 2.5, 57.5 5.5, 61 7.5
             C65.5 10, 71 9.5, 75 12.5
             C79 15.5, 80.5 21, 83.5 25
             C86.5 29, 92 31.5, 94 36
             C96 40.5, 93.5 45.5, 94.5 50
             C95.5 54.5, 99.5 59.5, 97.5 64
             C95.5 68.5, 90 70, 87.5 74.5
             C85 79, 86 85, 82 88.5
             C78 92, 72 90.5, 67.5 93.5
             C63 96.5, 59 99, 54.5 97.5
             C50 96, 46 92.5, 41.5 92.5
             C37 92.5, 32.5 96.5, 28 95
             C23.5 93.5, 21.5 88, 17.5 85
             C13.5 82, 7.5 81, 5 76.5
             C2.5 72, 4.5 66.5, 3 62
             C1.5 57.5, -2 52.5, 0.5 48
             C3 43.5, 7.5 40.5, 9 36
             C10.5 31.5, 9 25.5, 12.5 21.5
             C16 17.5, 22 17.5, 26 14
             C30 10.5, 31 4.5, 36 3
             C41 1.5, 45.5 4.5, 50 2.5 Z"
        />

        <defs>
          <path
            id="textPath"
            d="M 50, 50 m -32, 0 a 32,32 0 1,1 64,0 a 32,32 0 1,1 -64,0"
          />
        </defs>

        {/* Circular Text */}
        <text className="text-[6.5px] fill-white uppercase tracking-widest font-semibold opacity-90">
          <textPath href="#textPath" startOffset="0%">
            Try worry-free for 30 days &nbsp;&bull;&nbsp; Try worry-free for 30 days &nbsp;&bull;&nbsp;
          </textPath>
        </text>

        {/* Inner Content - Rotated */}
        <g transform="translate(50, 50) rotate(-10) scale(0.85) translate(-50, -50)">
          <text x="50" y="44" textAnchor="middle" className="text-2xl font-extrabold fill-white tracking-tighter">
            100%
          </text>
          
          <line x1="32" y1="48" x2="68" y2="48" stroke="white" strokeWidth="0.5" opacity="0.6" />
          
          <text x="50" y="57" textAnchor="middle" className="text-[9px] font-bold fill-white tracking-wide">
            Wyze
          </text>
          <text x="50" y="66" textAnchor="middle" className="text-[9px] font-bold fill-white tracking-wide">
            satisfaction
          </text>
          <text x="50" y="75" textAnchor="middle" className="text-[9px] font-bold fill-white tracking-wide">
            guarantee
          </text>
        </g>
      </svg>
    </div>
  );
}
