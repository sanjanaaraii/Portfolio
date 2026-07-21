function PalmTree({ flip }) {
  return (
    <svg
      className={`palm-svg ${flip ? "palm-flip" : ""}`}
      viewBox="0 0 200 400"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M100 340 C96 300 92 220 108 150"
        stroke="#3a1f45"
        strokeWidth="14"
        fill="none"
        strokeLinecap="round"
      />
      <g fill="#3a1f45">
        <path d="M108 150 C60 130 20 140 6 110 C46 110 84 120 108 150Z" />
        <path d="M108 150 C64 100 30 70 22 30 C68 56 96 96 108 150Z" />
        <path d="M108 150 C110 88 96 46 116 4 C136 50 132 96 108 150Z" />
        <path d="M108 150 C152 96 190 76 196 34 C158 52 122 90 108 150Z" />
        <path d="M108 150 C160 128 196 132 200 100 C160 104 128 120 108 150Z" />
      </g>
    </svg>
  );
}

export default PalmTree;