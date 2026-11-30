import type { ReactNode } from "react";
import type { LessonSubject } from "../types";

export function WaveVisual() {
  return (
    <svg viewBox="0 0 330 148" className="visual-svg" aria-hidden="true">
      <defs>
        <linearGradient id="wave" x1="0" x2="1">
          <stop stopColor="#4f46e5" />
          <stop offset="1" stopColor="#16a6a1" />
        </linearGradient>
      </defs>
      {[22, 45, 68, 91, 114].map((y) => (
        <line key={y} x1="34" y1={y} x2="295" y2={y} stroke="#dbe4ee" strokeWidth="1" />
      ))}
      <path
        d="M25 73c20-54 39 54 59 0s39 54 59 0 39 54 59 0 39 54 59 0 39 54 59 0"
        fill="none"
        stroke="url(#wave)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="74" cy="20" r="7" fill="#ff8c75" opacity=".75" />
      <circle cx="257" cy="125" r="5" fill="#25b5aa" opacity=".55" />
    </svg>
  );
}

export function MatrixVisual() {
  return (
    <div className="matrix-visual">
      <div className="matrix-bracket">(</div>
      <div className="matrix-grid">
        <span>3, 3</span>
        <span>0, 5</span>
        <span>5, 0</span>
        <span>1, 1</span>
      </div>
      <div className="matrix-bracket">)</div>
    </div>
  );
}

export function FractalVisual() {
  return (
    <svg viewBox="0 0 330 148" className="visual-svg" aria-hidden="true">
      <g fill="none" stroke="#7c65d9" strokeWidth="1.5" opacity=".82">
        <circle cx="165" cy="74" r="44" />
        <circle cx="165" cy="30" r="22" />
        <circle cx="165" cy="118" r="22" />
        <circle cx="121" cy="74" r="22" />
        <circle cx="209" cy="74" r="22" />
        <circle cx="143" cy="52" r="11" />
        <circle cx="187" cy="52" r="11" />
        <circle cx="143" cy="96" r="11" />
        <circle cx="187" cy="96" r="11" />
      </g>
    </svg>
  );
}

export function Badge({ subject }: { subject: LessonSubject }) {
  return <span className={`badge badge-${subject.tone}`}>{subject.name}</span>;
}

