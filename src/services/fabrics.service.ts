import { demoLineas } from "@/data/lineas";
import { demoFabrics } from "@/data/fabrics";
import type { Fabric } from "@/types/fabric";
import type { LineaDemo } from "@/types/linea";

export type ProductLineaSummary = Pick<
  LineaDemo,
  "id" | "slug" | "name" | "description" | "image" | "imageAlt" | "contenidoDemostrativo"
> & {
  fabricCount: number;
};

export function sortFabricsByOrder(fabrics: Fabric[]): Fabric[] {
  return [...fabrics].sort((firstFabric, secondFabric) => firstFabric.orden - secondFabric.orden);
}

export function getAllFabrics(): Fabric[] {
  return sortFabricsByOrder(demoFabrics);
}

export function getPublishedFabrics(): Fabric[] {
  return sortFabricsByOrder(demoFabrics.filter((fabric) => fabric.publicada));
}

export function getFabricById(fabricId: string): Fabric | undefined {
  return demoFabrics.find((fabric) => fabric.id === fabricId);
}

export function getFabricBySlug(fabricSlug: string): Fabric | undefined {
  return demoFabrics.find((fabric) => fabric.slug === fabricSlug);
}

export function getFabricsByCategory(categorySlug: string): Fabric[] {
  return sortFabricsByOrder(
    demoFabrics.filter((fabric) => fabric.categoria.slug === categorySlug),
  );
}

export function getPublishedFabricsByLinea(lineaId: string): Fabric[] {
  return sortFabricsByOrder(
    demoFabrics.filter((fabric) => fabric.publicada && fabric.lineaId === lineaId),
  );
}

export function getProductLineas(): ProductLineaSummary[] {
  const publishedFabrics = getPublishedFabrics();
  const fabricCountByLinea = new Map<string, number>();

  for (const fabric of publishedFabrics) {
    fabricCountByLinea.set(fabric.lineaId, (fabricCountByLinea.get(fabric.lineaId) ?? 0) + 1);
  }

  return demoLineas
    .filter((linea) => fabricCountByLinea.has(linea.id))
    .map((linea) => ({
      id: linea.id,
      slug: linea.slug,
      name: linea.name,
      description: linea.description,
      image: linea.image,
      imageAlt: linea.imageAlt,
      contenidoDemostrativo: linea.contenidoDemostrativo,
      fabricCount: fabricCountByLinea.get(linea.id) ?? 0,
    }));
}
