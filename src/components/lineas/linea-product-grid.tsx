import Image from "next/image";

import type { LineaDemo, LineaItemDemo } from "@/types/linea";

type LineaProductGridProps = {
  linea: LineaDemo;
};

type ProductCardData = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  isDemo: boolean;
};

function mapItemToCard(item: LineaItemDemo): ProductCardData {
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    description: item.description,
    image: item.image,
    imageAlt: item.imageAlt,
    isDemo: item.isDemo,
  };
}

export function LineaProductGrid({ linea }: LineaProductGridProps) {
  const cards = linea.items.map(mapItemToCard);

  return (
    <section id="articulos" className="space-y-6 anchor-section" aria-labelledby="linea-articulos-heading">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6f8290]">Linea seleccionada</p>
        <h2 id="linea-articulos-heading" className="text-3xl font-semibold text-[#143246]">
          Nuestros articulos
        </h2>
        <p className="max-w-3xl rounded-[1.25rem] border border-[#d7e1e7] bg-white/86 px-4 py-3 text-sm leading-7 text-[#516575] shadow-[0_12px_24px_rgba(18,43,59,0.05)]">
          Catalogo demostrativo. Las imagenes, nombres y prendas no representan productos ni disponibilidad real de 8tex.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            className="group relative isolate overflow-hidden rounded-[1.5rem] border border-[#d5dee5] bg-[#dfe7ec] text-left shadow-[0_18px_36px_rgba(18,43,59,0.08)] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#1d4963]"
            aria-label={`Ver detalle de ${card.name}`}
          >
            <div className="relative aspect-[1.15/1] overflow-hidden">
              <Image
                src={card.image}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.06] group-hover:translate-y-[-0.35rem] motion-reduce:transition-none motion-reduce:group-hover:transform-none"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,15,22,0.02),rgba(8,15,22,0.14)_44%,rgba(8,15,22,0.6)_100%)] transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none" />
              <div className="absolute inset-x-0 bottom-0 z-10 translate-y-0 bg-[linear-gradient(180deg,rgba(14,30,41,0)_0%,rgba(14,30,41,0.82)_100%)] px-5 py-5 text-white transition-transform duration-300 group-hover:translate-y-[-0.1rem] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/66">
                  {card.category}
                </p>
                <p className="mt-2 text-xl font-semibold text-white">{card.name}</p>
                <p className="mt-2 text-sm leading-6 text-white/82">
                  {card.description}
                </p>
                <p className="mt-3 text-sm font-medium text-white/92">Ver detalle</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
