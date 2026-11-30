// Original vector illustration; no simulated performance readout.
export function SignalStudy() {
  return <div className="silicon-scene" aria-hidden="true">
    <div className="silicon-halo"/>
    <svg className="silicon-chip" viewBox="0 0 480 480" fill="none">
      <defs>
        <linearGradient id="package" x1="90" y1="80" x2="380" y2="400" gradientUnits="userSpaceOnUse"><stop stopColor="#596055"/><stop offset=".25" stopColor="#222a24"/><stop offset=".72" stopColor="#111a14"/><stop offset="1" stopColor="#3a4438"/></linearGradient>
        <linearGradient id="die" x1="150" y1="120" x2="330" y2="350" gradientUnits="userSpaceOnUse"><stop stopColor="#bcb89a"/><stop offset=".23" stopColor="#626e5a"/><stop offset=".51" stopColor="#283e35"/><stop offset=".76" stopColor="#99826b"/><stop offset="1" stopColor="#b6b49a"/></linearGradient>
        <linearGradient id="metal" x1="80" y1="80" x2="400" y2="390" gradientUnits="userSpaceOnUse"><stop stopColor="#d7c7a4"/><stop offset=".35" stopColor="#686f5a"/><stop offset=".7" stopColor="#a58b6c"/><stop offset="1" stopColor="#e0d4b4"/></linearGradient>
        <linearGradient id="glass" x1="110" y1="100" x2="350" y2="350" gradientUnits="userSpaceOnUse"><stop stopColor="white" stopOpacity=".16"/><stop offset=".38" stopColor="white" stopOpacity="0"/><stop offset="1" stopColor="white" stopOpacity=".03"/></linearGradient>
        <pattern id="etch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1h4" stroke="#d6d7ad" strokeOpacity=".2" strokeWidth=".6"/></pattern>
        <filter id="chip-shadow" x="-40%" y="-40%" width="180%" height="200%"><feDropShadow dx="-3" dy="22" stdDeviation="18" floodColor="#000" floodOpacity=".7"/></filter>
      </defs>
      <g className="board-traces" stroke="#64745b" strokeWidth=".7" opacity=".28">
        {Array.from({length:8},(_,i)=><g key={i}><path d={`M${166+i*20} 84V${42-i*4}l-30-30V0 M${166+i*20} 396v${42-i*3}l30 30v24 M84 ${166+i*20}H${42-i*4}l-30-30H0 M396 ${166+i*20}h${42-i*4}l30 30h24`}/></g>)}
      </g>
      <g filter="url(#chip-shadow)">
        <path d="M109 88H371L392 109V371L371 392H109L88 371V109Z" fill="#0c120e" stroke="#384537"/>
        {Array.from({length:28},(_,i)=><g key={i} fill="url(#metal)"><rect x={108+i*9.7} y="70" width="4.5" height="21" rx="1"/><rect x={108+i*9.7} y="389" width="4.5" height="21" rx="1"/><rect x="70" y={108+i*9.7} width="21" height="4.5" rx="1"/><rect x="389" y={108+i*9.7} width="21" height="4.5" rx="1"/></g>)}
        <path d="M109 84H371L396 109V371L371 396H109L84 371V109Z" fill="url(#package)" stroke="url(#metal)" strokeWidth="1.2"/>
        <path d="M114 96H366L384 114V366L366 384H114L96 366V114Z" stroke="#c7c8a4" strokeOpacity=".15"/>
        <rect x="136" y="136" width="208" height="208" rx="2" fill="#0c1711" stroke="url(#metal)" strokeWidth="2"/>
        <rect x="143" y="143" width="194" height="194" fill="url(#die)"/>
        {[0,1,2,3].map(i=><g key={i} transform={`translate(${154+(i%2)*85} ${155+Math.floor(i/2)*85})`}><rect width="77" height="77" fill="#182e24" fillOpacity=".8" stroke="#d4cd9d" strokeOpacity=".5"/><rect x="4" y="4" width="69" height="69" fill="url(#etch)"/>{Array.from({length:5},(_,j)=><path key={j} d={`M${11+j*12} 7v63`} stroke="#9ba17c" strokeWidth=".8" strokeOpacity=".45"/>)}<rect x="25" y="26" width="26" height="25" fill="#bba581" fillOpacity=".45" stroke="#b7bd93" strokeWidth=".7"/></g>)}
        {Array.from({length:12},(_,i)=><g key={i} stroke="url(#metal)" strokeWidth=".7" opacity=".5"><path d={`M${150+i*16} 136v-16l-5-5V99 M${150+i*16} 344v16l5 5v16 M136 ${150+i*16}h-16l-5-5H99 M344 ${150+i*16}h16l5 5h16`}/></g>)}
        <rect x="143" y="143" width="194" height="194" fill="url(#glass)"/>
        <circle cx="110" cy="110" r="3" fill="#bdb595"/>
        <path d="M107 370h20m-20 5h11" stroke="#9b9f86" strokeWidth="1.4" opacity=".5"/>
      </g>
    </svg>
  </div>;
}
