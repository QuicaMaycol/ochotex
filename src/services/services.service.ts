import { demoServices } from "@/data/services";
import type { Service } from "@/types/service";

export function sortServicesByOrder(services: Service[]): Service[] {
  return [...services].sort((firstService, secondService) => firstService.orden - secondService.orden);
}

export function getAllServices(): Service[] {
  return sortServicesByOrder(demoServices);
}

export function getActiveServices(): Service[] {
  return sortServicesByOrder(demoServices.filter((service) => service.activo));
}

export function getServiceById(serviceId: string): Service | undefined {
  return demoServices.find((service) => service.id === serviceId);
}

export function getServiceBySlug(serviceSlug: string): Service | undefined {
  return demoServices.find((service) => service.slug === serviceSlug);
}
