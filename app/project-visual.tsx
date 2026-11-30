const spiByte = [1, 0, 1, 1, 0, 0, 1, 0];
const spiSignals = [
  { name: 'CS#', levels: [1, ...spiByte.flatMap(() => [0, 0]), 1] },
  { name: 'SCLK', levels: [0, ...spiByte.flatMap(() => [0, 1]), 0] },
  { name: 'MOSI', levels: [0, ...spiByte.flatMap(bit => [bit, bit]), 0] },
];

export function ProjectVisual({ kind }: { kind: 'cache' | 'fifo' | 'spi' | 'regression' | 'robotics' | 'extensions' | 'systolic' }) {
  switch (kind) {
    case 'systolic':
      return <figure className="systolic-visual"><div className="systolic-grid" role="img" aria-label="Eight by eight systolic array. Operands pass between neighbouring processing elements.">{Array.from({length:64},(_,i)=><span key={i} className={Math.floor(i/8)+i%8===6?'lit':''}/>)}</div><figcaption>INT8 in · INT32 accumulation</figcaption></figure>;
    case 'robotics':
      return <figure className="robot-visual">
        <svg viewBox="0 0 440 180" role="img" aria-label="Illustration of a camera locating an object and a three-joint robotic arm reaching toward it">
          <defs><pattern id="robot-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" strokeOpacity=".08"/></pattern></defs>
          <rect width="440" height="180" fill="url(#robot-grid)"/>
          <path d="M25 151H415" stroke="currentColor" strokeOpacity=".2"/>
          <path d="M92 145V126L146 67L223 93L260 128" fill="none" stroke="currentColor" strokeWidth="11" strokeLinejoin="round"/>
          <path d="M74 150H111M245 132L262 126L272 141" fill="none" stroke="currentColor" strokeWidth="5"/>
          {[ [92,126], [146,67], [223,93] ].map(([cx,cy])=><circle key={cx} cx={cx} cy={cy} r="8" className="arm-joint" stroke="currentColor" strokeWidth="2"/>)}
          <path d="M321 41L279 118M321 41L358 118" fill="none" stroke="currentColor" strokeDasharray="3 5" opacity=".3"/>
          <rect x="308" y="26" width="27" height="20" rx="4" fill="none" stroke="currentColor"/><circle cx="321" cy="36" r="5" fill="none" stroke="currentColor"/>
          <rect x="293" y="104" width="44" height="44" rx="2" fill="none" stroke="currentColor" strokeDasharray="6 4"/>
          <rect x="307" y="117" width="16" height="28" rx="5" fill="currentColor" opacity=".3"/>
          <text x="293" y="96" fill="currentColor" fontSize="9" fontFamily="monospace">TARGET</text>
        </svg>
        <figcaption>Perception → coordinates → motion</figcaption>
      </figure>;
    case 'extensions':
      return <div className="extension-visual" role="img" aria-label="Five published Chrome extensions">
        <div className="mini-browser"><div className="browser-chrome"><i/><i/><i/><span/></div><div className="extension-tiles">{['▤','⌕','↗','◈','≡'].map((symbol,index)=><span key={index}>{symbol}</span>)}</div><div className="browser-lines"><i/><i/></div></div>
        <span className="visual-caption">Five ideas. Shipped to the browser.</span>
      </div>;
    case 'cache':
      return (
        <div className="architecture" role="img" aria-label="Cache read path: CPU, L1 cache, and memory">
          <span className="architecture-node">CPU</span>
          <span className="architecture-wire" aria-hidden="true"/>
          <span className="architecture-node architecture-core">L1 CACHE<small>tag / index / offset</small></span>
          <span className="architecture-wire" aria-hidden="true"/>
          <span className="architecture-node">MEMORY</span>
        </div>
      );
    case 'fifo':
      return (
        <figure className="project-visual">
          <div className="fifo-slots" role="img" aria-label="Eight-slot FIFO example. Slots 6, 7, 0, and 1 are occupied. Read next at slot 6 and write next at slot 2.">
            {Array.from({ length: 8 }, (_, slot) => (
              <div className="fifo-slot" key={slot}>
                <span className={slot < 2 || slot >= 6 ? 'fifo-cell occupied' : 'fifo-cell'}>{slot}</span>
                {slot === 2 && <span className="fifo-pointer">↑<br/>Write</span>}
                {slot === 6 && <span className="fifo-pointer">↑<br/>Read</span>}
              </div>
            ))}
          </div>
          <figcaption>Example queue · 4 of 8 slots used, with data wrapping from slot 7 to 0.</figcaption>
        </figure>
      );
    case 'spi':
      return (
        <figure className="project-visual">
          <div className="spi-timing" role="img" aria-label="Example SPI Mode 0 timing. Chip select is active low, the clock idles low, and MOSI is sampled on each rising clock edge.">
            {spiSignals.map(({ name, levels }) => (
              <div className="signal-row" key={name}>
                <span>{name}</span>
                <div className="signal-wave" aria-hidden="true">
                  {levels.map((level, index) => (
                    <i className={`signal-step ${level ? 'high' : 'low'}${index > 0 && level !== levels[index - 1] ? ' edge' : ''}`} key={index}/>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <figcaption>Example SPI Mode 0 transfer · MOSI is sampled on SCLK’s rising edges.</figcaption>
        </figure>
      );
    case 'regression':
      return (
        <figure className="project-visual">
          <dl className="regression-results">
            <div>
              <dt>Standard regression</dt>
              <dd><strong>64/64</strong> checks passed</dd>
              <dd><meter aria-label="Standard checks passed" min={0} max={64} value={64}/></dd>
            </div>
            <div>
              <dt>Injected defects</dt>
              <dd><strong>4/6</strong> detected</dd>
              <dd><meter aria-label="Injected defects detected" min={0} max={6} value={4}/></dd>
            </div>
          </dl>
          <figcaption>Recorded results from the project’s test reports.</figcaption>
        </figure>
      );
  }
}
