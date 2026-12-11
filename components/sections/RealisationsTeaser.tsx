import Link from "next/link";

const VIGNETTES = [
  { src: "/realisations/pac/installation-complete-poster.jpg", label: "PAC air/eau", video: true },
  { src: "/realisations/pac/atlantic-alfea-m-poster.jpg", label: "Atlantic Alféa", video: true },
  { src: "/realisations/pac/york-exterieur-dalle.jpg", label: "PAC York" },
  { src: "/realisations/daikin-stylish-1.jpg", label: "Clim Daikin" },
];

/** Vitrine des réalisations, en haut de l'accueil : vignettes + accès direct. */
export function RealisationsTeaser() {
  return (
    <Link
      href="/realisations"
      data-cursor="hover"
      className="group block rounded-3xl border border-white/10 bg-white/[0.03] p-3 transition-colors hover:border-white/25 md:p-4"
    >
      <div className="grid grid-cols-4 gap-2 md:gap-3">
        {VIGNETTES.map((v) => (
          <div
            key={v.src}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-obsidian-800"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={v.src}
              alt={v.label}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            {v.video && (
              <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-obsidian-900 md:h-11 md:w-11">
                <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </span>
            )}
            <span className="absolute inset-x-0 bottom-0 hidden p-2.5 text-left text-[11px] font-medium text-white md:block">
              {v.label}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 px-2 pb-1">
        <span className="text-left">
          <span className="block text-lg font-semibold text-ash-100 md:text-xl">
            Voir nos réalisations
          </span>
          <span className="block text-sm text-ash-400">
            Photos et vidéos de nos chantiers : PAC air/eau, PAC air/air, clim
          </span>
        </span>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ash-100 text-xl text-obsidian-900 transition-transform group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}
