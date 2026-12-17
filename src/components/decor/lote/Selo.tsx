const saira = { fontFamily: "var(--ff-saira), sans-serif" };
const publicSans = { fontFamily: "var(--ff-public), sans-serif" };

/** Carimbo do lote, ao lado do nome no topo. */
export default function Selo() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className="h-auto w-[190px] -rotate-12 opacity-90"
    >
      <defs>
        <path
          id="lote-selo"
          d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"
        />
      </defs>
      <circle
        cx="100"
        cy="100"
        r="94"
        fill="none"
        stroke="#7d1a13"
        strokeWidth="4"
      />
      <circle
        cx="100"
        cy="100"
        r="56"
        fill="none"
        stroke="#7d1a13"
        strokeWidth="2"
      />
      <text
        fontWeight="700"
        fontSize="15"
        letterSpacing="3"
        fill="#7d1a13"
        style={publicSans}
      >
        <textPath href="#lote-selo">
          CAFÉ COM CÓDIGO · SÃO JOSÉ · SC ·{" "}
        </textPath>
      </text>
      <text
        x="100"
        y="96"
        textAnchor="middle"
        fontSize="30"
        fill="#7d1a13"
        style={saira}
      >
        RJ·MG
      </text>
      <text
        x="100"
        y="124"
        textAnchor="middle"
        fontSize="30"
        fill="#7d1a13"
        style={saira}
      >
        ·SC
      </text>
    </svg>
  );
}
