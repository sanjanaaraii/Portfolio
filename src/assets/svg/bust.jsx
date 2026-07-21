function Bust() {
  return (
    <svg
      className="w-[220px] h-auto drop-shadow-[0_12px_22px_rgba(120,60,140,0.35)]"
      viewBox="0 0 240 320"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bustChrome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dfe9ff" />
          <stop offset="35%" stopColor="#ffc2e8" />
          <stop offset="65%" stopColor="#ff9fe6" />
          <stop offset="100%" stopColor="#e0559f" />
        </linearGradient>

        <linearGradient id="pedestal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7d9ff" />
          <stop offset="100%" stopColor="#e08fd4" />
        </linearGradient>

        <clipPath id="bustClip">
          <path d="M120 12c-30 0-46 22-48 46-10 4-16 14-14 26 2 10 10 16 18 18-2 18 4 34 16 46-4 10-16 18-32 24-18 6-26 16-26 30v20h172v-20c0-14-8-24-26-30-16-6-28-14-32-24 12-12 18-28 16-46 8-2 16-8 18-18 2-12-4-22-14-26-2-24-18-46-48-46z" />
        </clipPath>
      </defs>

      <path
        d="M120 12c-30 0-46 22-48 46-10 4-16 14-14 26 2 10 10 16 18 18-2 18 4 34 16 46-4 10-16 18-32 24-18 6-26 16-26 30v20h172v-20c0-14-8-24-26-30-16-6-28-14-32-24 12-12 18-28 16-46 8-2 16-8 18-18 2-12-4-22-14-26-2-24-18-46-48-46z"
        fill="url(#bustChrome)"
      />

      <g clipPath="url(#bustClip)">
        <rect
          x="0"
          y="0"
          width="240"
          height="320"
          fill="rgba(255,255,255,0.18)"
        />
      </g>

      <rect
        x="82"
        y="222"
        width="76"
        height="14"
        fill="#e9defc"
        opacity="0.9"
      />

      <path
        d="M52 254h136l14 12v46H38v-46z"
        fill="url(#pedestal)"
      />

      <path
        d="M52 254h136l14 12H38z"
        fill="#f3ecff"
        opacity="0.55"
      />
    </svg>
  );
}

export default Bust;