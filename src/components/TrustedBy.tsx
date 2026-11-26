import { Reveal } from "./Reveal";

const LOGOS = [
  {
    name: "Linearity",
    svg: (
      <svg
        className="h-5 w-auto"
        viewBox="0 0 132 24"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="4"
          width="16"
          height="16"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M6 15L14 9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text
          x="26"
          y="17"
          fill="currentColor"
          fontSize="15"
          fontWeight="600"
          letterSpacing="-0.02em"
          fontFamily="var(--font-geist-sans), sans-serif"
        >
          Linearity
        </text>
      </svg>
    ),
  },
  {
    name: "Vektor",
    svg: (
      <svg
        className="h-5 w-auto"
        viewBox="0 0 110 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 5L11 19L19 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="11" cy="7" r="2" fill="currentColor" />
        <text
          x="27"
          y="17"
          fill="currentColor"
          fontSize="15"
          fontWeight="600"
          letterSpacing="-0.02em"
          fontFamily="var(--font-geist-sans), sans-serif"
        >
          Vektor
        </text>
      </svg>
    ),
  },
  {
    name: "Kinetix",
    svg: (
      <svg
        className="h-5 w-auto"
        viewBox="0 0 116 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 18V6M4 12L14 6M9 9.5L16 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="25"
          y="17"
          fill="currentColor"
          fontSize="15"
          fontWeight="600"
          letterSpacing="-0.02em"
          fontFamily="var(--font-geist-sans), sans-serif"
        >
          Kinetix
        </text>
      </svg>
    ),
  },
  {
    name: "Northstar",
    svg: (
      <svg
        className="h-5 w-auto"
        viewBox="0 0 132 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M11 3L13.2 9.8L20 12L13.2 14.2L11 21L8.8 14.2L2 12L8.8 9.8L11 3Z"
          fill="currentColor"
        />
        <text
          x="27"
          y="17"
          fill="currentColor"
          fontSize="15"
          fontWeight="600"
          letterSpacing="-0.02em"
          fontFamily="var(--font-geist-sans), sans-serif"
        >
          Northstar
        </text>
      </svg>
    ),
  },
  {
    name: "Stratos",
    svg: (
      <svg
        className="h-5 w-auto"
        viewBox="0 0 118 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 9H17M6 13H20M3 17H15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="28"
          y="17"
          fill="currentColor"
          fontSize="15"
          fontWeight="600"
          letterSpacing="-0.02em"
          fontFamily="var(--font-geist-sans), sans-serif"
        >
          Stratos
        </text>
      </svg>
    ),
  },
];

export function TrustedBy() {
  return (
    <section
      aria-label="Trusted by leading teams"
      className="border-y border-white/[0.06] py-12"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-center text-xs text-slate-500">
            Trusted by 4,200+ product and engineering teams
          </p>
          <div className="mt-7 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {LOGOS.map((logo) => (
              <div
                key={logo.name}
                aria-label={logo.name}
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                {logo.svg}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
