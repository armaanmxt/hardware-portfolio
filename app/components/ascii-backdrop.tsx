'use client';

import dynamic from 'next/dynamic';

const GradientASCII = dynamic(() => import('./gradient-ascii'), { ssr: false });

export function AsciiBackdrop() {
  return <div className="ascii-backdrop" aria-hidden="true">
    <GradientASCII
      colors={['#1b123c', '#7654ff', '#ee83b8', '#ffd1a2']}
      shape="rise"
      scrollMotion
      characters=" .:01"
      cellSize={12}
      density={0.65}
      glyphOpacity={0.9}
      gradientOpacity={0.06}
      glow={0.03}
      speed={0.35}
      flow={0.3}
      flicker={0}
      grain={0}
      softness={0.65}
      mouseInteraction
      scrambleRadius={0.1}
      clickEffect="none"
      intro={false}
      dpr={1}
    />
  </div>;
}
