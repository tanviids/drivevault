export function AnimatedCarScene() {
  return <div className="animated-road-scene" role="img" aria-label="Illustrated car travelling from right to left along a quiet road">
    <div className="road-scene-label"><span>THE OPEN ROAD</span><span>DRIVEVAULT · 01</span></div>
    <svg className="road-scene-art" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="road-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#292b29"/><stop offset=".62" stopColor="#55564d"/><stop offset="1" stopColor="#8b8067"/></linearGradient>
        <linearGradient id="road-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#454743"/><stop offset="1" stopColor="#202321"/></linearGradient>
        <linearGradient id="car-paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ddd8c9"/><stop offset=".48" stopColor="#aaa997"/><stop offset="1" stopColor="#666b64"/></linearGradient>
        <radialGradient id="road-sunset"><stop offset="0" stopColor="#d5b78b" stopOpacity=".55"/><stop offset="1" stopColor="#d5b78b" stopOpacity="0"/></radialGradient>
        <filter id="car-shadow" x="-20%" y="-30%" width="140%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>
      </defs>
      <rect width="1200" height="600" fill="url(#road-sky)"/>
      <circle cx="885" cy="198" r="240" fill="url(#road-sunset)"/>
      <circle cx="885" cy="198" r="55" fill="#d3b68a" opacity=".72"/>
      <g className="road-cloud" fill="#d8d2c2" opacity=".13"><path d="M145 185c7-28 48-35 67-12 23-20 59-7 61 18h-129z"/><path d="M748 130c8-22 39-26 54-9 18-15 45-5 47 15h-101z"/></g>
      <path d="M0 332c140-69 246-52 366-12 149 50 233 13 366-34 164-58 283-35 468 8v137H0z" fill="#454b45" opacity=".78"/>
      <path d="M0 367c148-39 273-12 399 18 147 36 294 6 423-23 134-31 243-16 378 21v72H0z" fill="#393e39"/>
      <g fill="#292e2a" opacity=".92"><path d="M75 297h22v69H75zM61 298l25-57 25 57z"/><path d="M1050 306h19v64h-19zM1036 307l23-50 24 50z"/><path d="M1110 316h16v52h-16zM1098 317l20-43 20 43z"/><path d="M255 319h15v45h-15zM243 320l19-41 20 41z"/></g>
      <path d="M0 395h1200v205H0z" fill="url(#road-ground)"/>
      <path d="M0 413h1200" stroke="#a59a7d" strokeOpacity=".44" strokeWidth="2"/>
      <g className="road-lane" fill="#d8d0bb" opacity=".64"><rect x="40" y="484" width="112" height="4" rx="2"/><rect x="315" y="484" width="112" height="4" rx="2"/><rect x="590" y="484" width="112" height="4" rx="2"/><rect x="865" y="484" width="112" height="4" rx="2"/><rect x="1140" y="484" width="112" height="4" rx="2"/></g>
      <g className="road-car">
        <path className="road-headlight-beam" d="M35 337L-112 302v69z" fill="#f0ddad"/>
        <path className="road-motion-streak" d="M500 302h78M508 319h120M503 337h62" stroke="#e8dfca" strokeWidth="3" strokeLinecap="round"/>
        <ellipse cx="176" cy="394" rx="158" ry="13" fill="#111412" opacity=".7" filter="url(#car-shadow)"/>
        <path d="M22 359l19-42c9-19 27-31 51-35l56-11c20-4 35-14 50-32l24-28c12-14 27-20 49-20h57c19 0 36 9 50 25l45 51 44 12c18 5 30 17 36 34l10 31-20 20H30z" fill="url(#car-paint)" stroke="#ede7d8" strokeOpacity=".54" strokeWidth="2"/>
        <path d="M157 272l44-41c11-11 23-16 39-16h23v64H149z" fill="#39423f" stroke="#b9b3a5" strokeWidth="2"/>
        <path d="M276 215h50c13 0 24 6 34 18l39 46H276z" fill="#343e3c" stroke="#b9b3a5" strokeWidth="2"/>
        <path d="M274 218v62M145 282h272" stroke="#d7d0c1" strokeOpacity=".66" strokeWidth="3"/>
        <path d="M48 321l53-4M430 321l39 11" stroke="#ece5d4" strokeOpacity=".55" strokeWidth="3"/>
        <path className="road-headlamp" d="M34 344h28" stroke="#f0ddad" strokeWidth="7" strokeLinecap="round"/><path className="road-tail-light" d="M463 351h27" stroke="#b65d48" strokeWidth="6" strokeLinecap="round"/>
        <path d="M96 337h50M295 337h50" stroke="#e4dece" strokeOpacity=".7" strokeWidth="2"/>
        <g className="road-wheel"><circle cx="112" cy="365" r="34" fill="#202322"/><circle cx="112" cy="365" r="22" fill="#888a82"/><circle cx="112" cy="365" r="8" fill="#343836"/><path d="M112 345v40M92 365h40M98 351l28 28M126 351l-28 28" stroke="#d1cbbb" strokeWidth="3"/></g>
        <g className="road-wheel"><circle cx="393" cy="365" r="34" fill="#202322"/><circle cx="393" cy="365" r="22" fill="#888a82"/><circle cx="393" cy="365" r="8" fill="#343836"/><path d="M393 345v40M373 365h40M379 351l28 28M407 351l-28 28" stroke="#d1cbbb" strokeWidth="3"/></g>
      </g>
      <path d="M0 566c192-20 346-12 516 0s363 17 684-2v36H0z" fill="#171a18" opacity=".72"/>
      <text x="52" y="548" fill="#d9d4c8" fillOpacity=".62" fontFamily="Arial,sans-serif" fontSize="12" letterSpacing="4">TAKE THE SCENIC ROUTE</text>
    </svg>
    <span className="road-scene-index">01 — 03</span>
  </div>;
}
