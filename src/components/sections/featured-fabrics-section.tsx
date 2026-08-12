import { FeaturedFabricsCarousel } from "@/components/fabrics/featured-fabrics-carousel";
import { featuredFabricsContent } from "@/data/featured-fabrics";
import { getPublishedFabrics } from "@/services/fabrics.service";

export function FeaturedFabricsSection() {
  const fabrics = getPublishedFabrics();

  const items = featuredFabricsContent.selections
    .map((selection) => {
      const fabric = fabrics.find((candidate) => candidate.id === selection.fabricId);

      if (!fabric) {
        return null;
      }

      return {
        fabric,
        sensation: selection.sensation,
      };
    })
    .filter((item) => item !== null);

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="anchor-section space-y-6 text-[color:var(--text-on-dark)]" aria-labelledby="telas-destacadas-titulo">
      <div className="section-heading-block max-w-4xl">
        <p className="section-heading-eyebrow text-[color:var(--text-soft-on-dark)]">
          {featuredFabricsContent.eyebrow}
        </p>
        <h2
          id="telas-destacadas-titulo"
          className="section-heading-title display-title text-3xl font-semibold text-[color:var(--text-on-dark)] sm:text-4xl"
        >
          {featuredFabricsContent.title}
        </h2>
        <p className="section-heading-description text-sm text-[color:var(--text-muted-on-dark)] sm:text-base">
          {featuredFabricsContent.description}
        </p>
      </div>

      <FeaturedFabricsCarousel items={items} note={featuredFabricsContent.note} />
    </section>
  );
}
