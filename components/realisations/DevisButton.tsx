"use client";

/** Bouton « Je souhaite un devis » : préremplit le type de projet du formulaire et y fait défiler la page. */
export function DevisButton({ type, label = "Je souhaite un devis" }: { type: string; label?: string }) {
  return (
    <a
      href="#devis"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("obsidian:type-projet", { detail: type }));
      }}
      className="btn-primary"
      data-cursor="hover"
    >
      {label}
    </a>
  );
}
