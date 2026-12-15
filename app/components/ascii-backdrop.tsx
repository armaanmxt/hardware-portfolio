'use client';

import dynamic from 'next/dynamic';

const GradientASCII = dynamic(() => import('./gradient-ascii'), { ssr: false });

export function AsciiBackdrop() {
  return <div className="ascii-backdrop" aria-hidden="true">
    <GradientASCII
      colors={['#17204b', '#5865ea', '#8fa5ff', '#a8efd9']}
      shape="rise"
      scrollMotion
      characters=" .:+=*"
      cellSize={10}
      density={0.8}
      glyphOpacity={0.9}
      gradientOpacity={0.03}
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
