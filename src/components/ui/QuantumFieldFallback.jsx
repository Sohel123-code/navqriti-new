// Show both source waves as well as their sum, including at cancellation.
function wavePath(valueAt) {
  return Array.from({ length: 81 }, (_, i) => {
    const y = 150 - 42 * valueAt(i * Math.PI / 20);
    return `${i ? "L" : "M"}${i * 7.5},${y.toFixed(1)}`;
  }).join(" ");
}

export default function QuantumFieldFallback({ mode, phase }) {
  const radians = phase * Math.PI / 180;
  return <div className="quantum-field-fallback" aria-hidden="true"><svg viewBox="0 0 600 300">
    {mode === 0 ? <>
      <path d={wavePath(Math.sin)} stroke="#c5b7ed" strokeWidth="2" strokeDasharray="5 4" />
      <path d={wavePath(x => Math.sin(x + radians))} stroke="#91d6de" strokeWidth="2" />
      <path d={wavePath(x => Math.sin(x) + Math.sin(x + radians))} stroke="#fff" strokeWidth="3" />
    </> : <g transform={`translate(300 150) rotate(${phase / 2})`}>
      {[0,30,60,90,120,150].map(angle => <ellipse key={angle} rx="125" ry="48" transform={`rotate(${angle})`} />)}
      <circle r="7" fill="currentColor" /><circle cx="125" r="4" fill="currentColor" />
    </g>}
  </svg></div>;
}
