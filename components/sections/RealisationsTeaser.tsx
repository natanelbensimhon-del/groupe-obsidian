import Link from "next/link";

const VIGNETTES = [
  { src: "/realisations/pac/installation-complete-poster.jpg", label: "PAC air/eau", video: true },
  { src: "/realisations/pac/atlantic-alfea-m-poster.jpg", label: "Atlantic Alféa", video: true },
  { src: "/realisations/daikin-stylish-1.jpg", label: "Clim Daikin" },
  { src: "/realisations/ite/ite-facade-enduit-poster.jpg", label: "Isolation par l'extérieur", video: true },
];

/** Vitrine des réalisations, en haut de l'accueil : vignettes + accès direct. */
export function RealisationsTeaser() {
  return (
    <Link
      href="/realisations"
      data-cursor="hover"
      className="group block rounded-3xl border border-white/15 bg-white/[0.04] p-3 transition-colors hover:border-white/30 md:p-5"
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:gap-4">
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
              <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-obsidian-900 md:h-14 md:w-14">
                <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </span>
            )}
            <span className="absolute inset-x-0 bottom-0 p-3 text-left text-xs font-medium text-white md:text-sm">
              {v.label}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 px-2 pb-1">
        <span className="text-left">
          <span className="block text-2xl font-semibold text-ash-100 md:text-3xl">
            Voir nos réalisations
          </span>
          <span className="mt-1 block text-sm text-ash-300 md:text-base">
            Photos et vidéos de nos chantiers : PAC air/eau, PAC air/air, isolation par l&apos;extérieur
          </span>
        </span>
        <span className="relative flex shrink-0 items-center gap-2 rounded-full bg-ash-100 py-3 pl-5 pr-4 text-sm font-semibold text-obsidian-900 transition-transform group-hover:translate-x-1 md:text-base">
          <span className="absolute inset-0 animate-ping rounded-full bg-ash-100/30 [animation-duration:2.5s]" aria-hidden />
          <span className="relative hidden sm:inline">Découvrir</span>
          <span className="relative text-xl">→</span>
        </span>
      </div>
    </Link>
  );
}
