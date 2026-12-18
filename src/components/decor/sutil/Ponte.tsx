/** Linhas da ponte Hercílio Luz: [x1, y1, x2, y2, espessura]. */
const LINHAS: ReadonlyArray<readonly [number, number, number, number, number]> =
  [
    // Tabuleiro e torres.
    [0, 232, 1440, 232, 6],
    [456, 56, 456, 258, 8],
    [484, 56, 484, 258, 8],
    [456, 70, 484, 70, 4],
    [456, 150, 484, 150, 4],
    [456, 210, 484, 210, 4],
    [956, 56, 956, 258, 8],
    [984, 56, 984, 258, 8],
    [956, 70, 984, 70, 4],
    [956, 150, 984, 150, 4],
    [956, 210, 984, 210, 4],
    // Pendurais do vão central.
    [495, 79, 495, 232, 2],
    [520, 96, 520, 232, 2],
    [545, 111, 545, 232, 2],
    [570, 124, 570, 232, 2],
    [595, 135, 595, 232, 2],
    [620, 144, 620, 232, 2],
    [645, 151, 645, 232, 2],
    [670, 156, 670, 232, 2],
    [695, 159, 695, 232, 2],
    [720, 160, 720, 232, 2],
    [745, 159, 745, 232, 2],
    [770, 156, 770, 232, 2],
    [795, 151, 795, 232, 2],
    [820, 144, 820, 232, 2],
    [845, 135, 845, 232, 2],
    [870, 124, 870, 232, 2],
    [895, 111, 895, 232, 2],
    [920, 96, 920, 232, 2],
    [945, 79, 945, 232, 2],
    // Pendurais dos vãos laterais.
    [59, 182, 59, 232, 2],
    [1029, 78, 1029, 232, 2],
    [118, 165, 118, 232, 2],
    [1088, 95, 1088, 232, 2],
    [176, 148, 176, 232, 2],
    [1146, 112, 1146, 232, 2],
    [235, 130, 235, 232, 2],
    [1205, 130, 1205, 232, 2],
    [294, 112, 294, 232, 2],
    [1264, 148, 1264, 232, 2],
    [352, 95, 352, 232, 2],
    [1322, 165, 1322, 232, 2],
    [411, 78, 411, 232, 2],
    [1381, 182, 1381, 232, 2],
  ];

/** Ponte Hercílio Luz (SC) com o sol laranja: abre a seção de experiências. */
export function Ponte() {
  return (
    <div
      aria-hidden="true"
      data-decor="ponte"
      className="relative h-[140px] overflow-hidden sm:h-[220px]"
    >
      <svg
        viewBox="0 0 1440 300"
        preserveAspectRatio="xMidYMax slice"
        width="100%"
        height="100%"
        className="absolute inset-0"
      >
        <rect width="1440" height="300" fill="var(--sutil-sc)" />
        <circle cx="1180" cy="90" r="54" fill="var(--sutil-sc-sol)" />
        <rect y="258" width="1440" height="42" fill="var(--sutil-sc-mar)" />
        <g fill="none" stroke="#ffffff" strokeLinecap="round">
          {LINHAS.map(([x1, y1, x2, y2, e]) => (
            <line
              key={`${x1}-${y1}-${x2}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              strokeWidth={e}
            />
          ))}
          <path d="M0 200 L470 60 Q720 260 970 60 L1440 200" strokeWidth="5" />
        </g>
      </svg>
    </div>
  );
}
