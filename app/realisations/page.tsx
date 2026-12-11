import { buildMetadata } from "@/lib/seo";
import { Gallery } from "@/components/realisations/Gallery";
import { DevisButton } from "@/components/realisations/DevisButton";
import { ContactForm } from "@/components/sections/ContactForm";
import { REALISATIONS, PAC_REALISATIONS, ITE_REALISATIONS } from "@/content/realisations";
import { PacRealisations } from "@/components/landing/PacRealisations";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Réalisations",
  description:
    "Nos chantiers en photos et vidéos : pompes à chaleur air/eau (York, De Dietrich, Atlantic, Ariston), climatisation réversible air/air (Daikin, Mitsubishi…) et isolation thermique par l'extérieur.",
  path: "/realisations",
  keywords: [
    "réalisations pompe à chaleur air eau",
    "réalisations climatisation",
    "réalisations isolation thermique par l'extérieur",
    "chantier ITE",
  ],
});

const CATEGORIES = [
  { id: "air-eau", label: "Pompe à chaleur air/eau" },
  { id: "air-air", label: "Pompe à chaleur air/air" },
  { id: "ite", label: "Isolation par l'extérieur" },
];

function Categorie({
  id,
  titre,
  intro,
  type,
  children,
}: {
  id: string;
  titre: string;
  intro: string;
  type: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-12 md:py-16">
      <div className="shell">
        <h2 className="font-display text-2xl font-semibold text-ash-100 md:text-3xl">{titre}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ash-300">{intro}</p>
        <div className="mt-8">{children}</div>
        <div className="mt-8">
          <DevisButton type={type} />
        </div>
      </div>
    </section>
  );
}

export default function RealisationsPage() {
  return (
    <>
      <section className="pt-28 md:pt-36">
        <div className="shell">
          <span className="label">Réalisations</span>
          <h1 className="mt-4 font-display text-4xl font-semibold text-ash-100 md:text-5xl">
            Nos chantiers, en photos et en vidéos.
          </h1>
          <div className="mt-6 flex flex-wrap gap-3">
            {CATEGORIES.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="btn-ghost" data-cursor="hover">
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <Categorie
        id="air-eau"
        titre="Pompe à chaleur air/eau"
        intro="Remplacement de chaudière : groupes extérieurs, modules hydrauliques et ballons d'eau chaude posés par nos équipes."
        type="Pompe à chaleur air/eau"
      >
        <PacRealisations items={PAC_REALISATIONS} theme="dark" />
      </Categorie>

      <Categorie
        id="air-air"
        titre="Pompe à chaleur air/air (climatisation réversible)"
        intro="Unités intérieures intégrées proprement, groupes extérieurs sur supports antivibratiles, liaisons maîtrisées."
        type="Climatisation résidentielle"
      >
        <Gallery items={REALISATIONS} />
      </Categorie>

      <Categorie
        id="ite"
        titre="Isolation thermique par l'extérieur"
        intro="Isolation des façades sous enduit : isolant collé et chevillé, sous-enduit armé, enduit de finition et traitement des tableaux et appuis."
        type="Isolation thermique par l'extérieur (ITE)"
      >
        <PacRealisations items={ITE_REALISATIONS} theme="dark" />
      </Categorie>

      <section id="devis" className="scroll-mt-24 border-t border-white/10 py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="label">Devis gratuit</span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-ash-100 md:text-4xl">
              Envie du même résultat chez vous ?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ash-300">
              Décrivez votre projet : nous vous recontactons pour organiser la
              visite technique et vous remettre un devis détaillé.
            </p>
            <p className="mt-6 text-sm text-ash-300">
              Ou écrivez-nous :{" "}
              <a href={`mailto:${SITE.contact.email}`} className="text-ash-100 hover:text-white">
                {SITE.contact.email}
              </a>
            </p>
          </div>
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
