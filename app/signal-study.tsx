'use client';

import { useState } from 'react';

// A small visual study of operands moving through a systolic grid.
export function SignalStudy() {
  const [step, setStep] = useState(5);
  return <div className="signal-study">
    <svg viewBox="0 0 440 370" role="img" aria-label={`Isometric eight by eight processing array. Signal diagonal ${step + 1} of 15 is highlighted.`}>
      <defs>
        <pattern id="study-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="currentColor" opacity=".16"/></pattern>
      </defs>
      <rect width="440" height="370" fill="url(#study-dots)"/>
      <g className="chip-plane" transform="translate(220 166) matrix(.92 .46 -.92 .46 0 0)">
        <rect x="-120" y="-102" width="240" height="240" rx="4" className="chip-shadow"/>
        <rect x="-120" y="-120" width="240" height="240" rx="4" className="chip-substrate"/>
        <rect x="-97" y="-97" width="194" height="194" className="chip-die"/>
        {Array.from({length:64}, (_,index)=>{
          const row=Math.floor(index/8), col=index%8, active=row+col===step;
          return <rect key={index} x={-85+col*22} y={-85+row*22} width="16" height="16" rx="1" className={active ? 'compute-cell active' : 'compute-cell'} style={{opacity:active?1: .16 + ((row*3+col*5)%7)*.065}}/>;
        })}
        {Array.from({length:12}, (_,i)=><g key={i} className="chip-pins"><path d={`M${-102+i*18} -120v-22 M${-102+i*18} 120v22 M-120 ${-102+i*18}h-22 M120 ${-102+i*18}h22`}/></g>)}
      </g>
      <path d="M65 111H30V58H85M375 242h35v65h-62" className="study-callout"/>
      <text x="32" y="45" className="study-label">INPUT</text>
      <text x="345" y="327" className="study-label">COMPUTE</text>
      <circle cx="65" cy="111" r="2" fill="currentColor"/><circle cx="375" cy="242" r="2" fill="currentColor"/>
    </svg>
    <div className="study-controls"><span>8 × 8 / signal study</span><button type="button" onClick={()=>setStep(value=>(value+1)%15)} aria-label="Advance the signal through the processing array">Step signal <span aria-hidden="true">＋</span></button></div>
  </div>;
}
