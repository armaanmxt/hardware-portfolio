'use client';

import dynamic from 'next/dynamic';

const GradientASCII = dynamic(() => import('./gradient-ascii'), { ssr: false });

export function AsciiBackdrop() {
  return <div className="ascii-backdrop" aria-hidden="true">
    <GradientASCII
      colors={['#23154b', '#735dff', '#ff7c52', '#ffc1a0']}
      shape="pinch"
      characters=" .:-=+*"
      cellSize={12}
      density={0.7}
      glyphOpacity={0.9}
      gradientOpacity={0.2}
      glow={0.2}
      speed={0.35}
      flow={0.3}
      flicker={0.04}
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
