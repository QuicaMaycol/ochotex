import { FeaturedFabricsCarousel } from "@/components/fabrics/featured-fabrics-carousel";
import { FabricCoverFlow } from "@/components/fabrics/fabric-coverflow";
import { FabricsExplorer } from "@/components/fabrics/fabrics-explorer";
import { featuredFabricsContent } from "@/data/featured-fabrics";
import { fabricCoverFlowItems } from "@/data/showcase";
import { getProductLineas, getPublishedFabrics } from "@/services/fabrics.service";

export function ProductsSection() {
  const fabrics = getPublishedFabrics();
  const lineas = getProductLineas();
  const featuredItems = featuredFabricsContent.selections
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

  return (
    <section
      id="productos"
      className="anchor-section space-y-8 text-[color:var(--text-on-dark)]"
      aria-labelledby="productos-titulo"
    >
      <div className="section-heading-block max-w-4xl">
        <p className="section-heading-eyebrow text-[color:var(--text-soft-on-dark)]">
          Productos
        </p>
        <h2
          id="productos-titulo"
          className="section-heading-title display-title text-3xl font-semibold text-[color:var(--text-on-dark)] sm:text-4xl"
        >
          Telas agrupadas por lineas textiles demostrativas
        </h2>
        <p className="section-heading-description text-sm text-[color:var(--text-muted-on-dark)] sm:text-base">
          Recorre lineas demostrativas, filtra sus telas y conserva el mismo detalle de
          disponibilidad, composicion y usos recomendados dentro de una sola seccion.
        </p>
      </div>

      {fabrics.length > 0 ? (
        <div className="space-y-6">
          <div className="rounded-[1.35rem] border border-[color:var(--accent-soft)]/22 bg-white/6 px-4 py-4">
            <p className="max-w-2xl text-sm leading-7 text-[color:var(--text-muted-on-dark)]">
              Las lineas, las telas y las muestras visuales son referenciales y ayudan a organizar
              el catalogo demostrativo por familias textiles.
            </p>
          </div>

          {featuredItems.length > 0 ? (
            <FeaturedFabricsCarousel items={featuredItems} note={featuredFabricsContent.note} />
          ) : null}

          <FabricsExplorer fabrics={fabrics} lineas={lineas} />
          <FabricCoverFlow items={fabricCoverFlowItems} />
        </div>
      ) : (
        <div className="rounded-[1.45rem] border border-dashed border-[color:var(--accent-soft)]/48 bg-white/8 px-5 py-6">
          <h3 className="text-xl font-semibold text-[color:var(--text-on-dark)]">
            Catalogo en preparacion
          </h3>
          <p className="mt-3 text-sm leading-7 text-[color:var(--text-muted-on-dark)] sm:text-base">
            Proximamente encontraras aqui los productos textiles disponibles de Ochotex.
          </p>
        </div>
      )}
    </section>
  );
}
