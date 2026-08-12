import type { ReactNode } from "react";

import type { Fabric } from "@/types/fabric";

import { FabricCard } from "@/components/fabrics/fabric-card";

type FabricsGridProps = {
  fabrics: Fabric[];
  selectedFabricId: string;
  onSelect: (fabricId: string) => void;
  renderMobileDetail: (fabric: Fabric) => ReactNode;
  desktopPanelId: string;
};

export function FabricsGrid({
  desktopPanelId,
  fabrics,
  onSelect,
  renderMobileDetail,
  selectedFabricId,
}: FabricsGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
      {fabrics.map((fabric) => {
        const isSelected = fabric.id === selectedFabricId;
        const mobileDetailPanelId = `fabric-panel-mobile-${fabric.id}`;

        return (
          <li key={fabric.id} className="list-none">
            <div className="space-y-3">
              <FabricCard
                fabric={fabric}
                onSelect={onSelect}
                selected={isSelected}
                detailPanelId={isSelected ? mobileDetailPanelId : desktopPanelId}
              />
              {isSelected ? (
                <div id={mobileDetailPanelId} className="xl:hidden">
                  {renderMobileDetail(fabric)}
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
