import { Link } from "react-router-dom";

function BrandLogo() {
  return (
    <Link
      to="/"
      aria-label="Wanderlist home"
      className="group inline-flex items-center gap-3"
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-[1.1rem] border border-[#e8dcc5] bg-gradient-to-br from-[#fffaf0] to-[#f0e5d1] text-[#183f35] shadow-sm transition-all duration-300 group-hover:-rotate-6 group-hover:shadow-md">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="h-6 w-6"
        >
          <path
            d="M12 21s7-6.15 7-12a7 7 0 1 0-14 0c0 5.85 7 12 7 12Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 5.8 13.15 9l3.25 1.15-3.25 1.15L12 14.5l-1.15-3.2L7.6 10.15 10.85 9 12 5.8Z"
            fill="#A87943"
          />
        </svg>
        <span className="absolute -right-1 -top-1 text-[11px] text-[#b58a4b] transition-transform duration-300 group-hover:rotate-12">
          ✦
        </span>
      </span>

      <span className="flex flex-col">
        <span className="font-serif text-[25px] font-semibold leading-[0.95] tracking-[-0.075em] text-[#183f35]">
          wander<span className="font-normal italic text-[#a87943]">list</span>
        </span>
        <span className="mt-1.5 text-[8px] font-bold uppercase tracking-[0.2em] text-slate-400">
          Collect moments, not miles
        </span>
      </span>
    </Link>
  );
}

export default BrandLogo;
