// Flat diagrams share the live scene's subject and fit the same reserved space.
export default function FrontierIllustration({ subject, className }) {
  return (
    <svg className={className} data-subject={subject} viewBox="0 0 320 180"
      aria-hidden="true" focusable="false" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
      {subject === "network" && <>
        <g opacity=".48">
          <path d="M61 62 125 35 197 55 259 89 202 133 122 145 61 118Z" />
          <path d="m61 62 69 30-69 26m64-83 5 57-8 53m8-53 67-37 5 78-72-41 129-3" />
        </g>
        {[[61,62],[61,118],[125,35],[122,145],[197,55],[202,133],[259,89],[130,92]].map(([x,y]) =>
          <circle key={x + "-" + y} cx={x} cy={y} r={x === 130 ? 8 : 4.5} fill="currentColor" />)}
        <circle cx="130" cy="92" r="16" opacity=".32" />
      </>}
      {subject === "orbital" && <>
        <path d="M55 90h210" strokeDasharray="2 7" opacity=".46" />
        {[107,213].map((x, index) => <g key={x} transform={`translate(${x} 90)`}>
          <ellipse rx="64" ry="25" transform="rotate(-48)" />
          <ellipse rx="64" ry="25" transform="rotate(48)" opacity=".64" />
          <circle r="6" fill="currentColor" />
          <circle cx={index ? 43 : -43} cy={index ? -47 : 47} r="4" fill="currentColor" />
        </g>)}
      </>}
      {subject === "grid" && <>
        <path d="M50 150h220m-201-7h69l-10-12H81z" opacity=".6" />
        <path d="m88 130 5-30 17-2 8 32zm19-40 37-45 12 10-38 48zm53-46 52 19-5 12-53-19zm58 26 15 9 15-7m-26 9 7 13 18 1" />
        {[[102,99,13],[151,49,12],[213,69,9]].map(([x,y,r]) => <g key={x}>
          <circle cx={x} cy={y} r={r} fill="#15151c" /><circle cx={x} cy={y} r="3" fill="currentColor" />
        </g>)}
        <path d="m227 125 14-7 14 7-14 7zm0 0v14l14 7 14-7v-14m-14 7v14" opacity=".65" />
      </>}
    </svg>
  );
}
