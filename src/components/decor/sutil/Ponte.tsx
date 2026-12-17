// Pendurais da ponte Hercílio Luz: [x, y do topo]. Todos descem até y=232.
const pendurais: ReadonlyArray<readonly [number, number]> = [
  [495, 79],
  [520, 96],
  [545, 111],
  [570, 124],
  [595, 135],
  [620, 144],
  [645, 151],
  [670, 156],
  [695, 159],
  [720, 160],
  [745, 159],
  [770, 156],
  [795, 151],
  [820, 144],
  [845, 135],
  [870, 124],
  [895, 111],
  [920, 96],
  [945, 79],
  [59, 182],
  [1029, 78],
  [118, 165],
  [1088, 95],
  [176, 148],
  [1146, 112],
  [235, 130],
  [1205, 130],
  [294, 112],
  [1264, 148],
  [352, 95],
  [1322, 165],
  [411, 78],
  [1381, 182],
];

function Torre({ x }: { x: number }) {
  return (
    <>
      <line x1={x} y1="56" x2={x} y2="258" strokeWidth="8" />
      <line x1={x + 28} y1="56" x2={x + 28} y2="258" strokeWidth="8" />
      {[70, 150, 210].map((y) => (
        <line key={y} x1={x} y1={y} x2={x + 28} y2={y} strokeWidth="4" />
      ))}
    </>
  );
}

/** Ponte de Florianópolis ao pôr do sol, na faixa acima da Experiência. */
export default function Ponte() {
  return (
    <div className="relative h-[260px] overflow-hidden">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 300"
        preserveAspectRatio="xMidYMax slice"
        width="100%"
        height="260"
        className="absolute inset-0"
      >
        <rect x="0" y="0" width="1440" height="300" fill="#0f5f73" />
        <circle cx="1180" cy="90" r="54" fill="#ff7a3d" />
        <rect x="0" y="258" width="1440" height="42" fill="#0c4e5f" />
        <g fill="none" stroke="#ffffff" strokeLinecap="round">
          <line x1="0" y1="232" x2="1440" y2="232" strokeWidth="6" />
          <Torre x={456} />
          <Torre x={956} />
          <path d="M0 200 L470 60 Q720 260 970 60 L1440 200" strokeWidth="5" />
          {pendurais.map(([x, y]) => (
            <line key={x} x1={x} y1={y} x2={x} y2="232" strokeWidth="2" />
          ))}
        </g>
      </svg>
    </div>
  );
}
