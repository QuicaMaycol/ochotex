import type { Fabric } from "@/types/fabric";

import { cx } from "@/lib/utils/cx";

type FabricSwatchProps = {
  fabric: Fabric;
  className?: string;
};

function getSwatchStyles(categorySlug: Fabric["categoria"]["slug"]) {
  switch (categorySlug) {
    case "tejido-de-punto":
      return {
        base:
          "bg-[linear-gradient(180deg,rgba(255,255,255,0.6),rgba(31,63,76,0.05)),repeating-linear-gradient(135deg,rgba(31,63,76,0.12)_0,rgba(31,63,76,0.12)_2px,transparent_2px,transparent_11px)]",
        overlay:
          "bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.55),transparent_30%),linear-gradient(90deg,rgba(31,63,76,0.07),transparent_40%,rgba(31,63,76,0.05))]",
      };
    case "deportivo":
      return {
        base:
          "bg-[linear-gradient(160deg,rgba(255,255,255,0.62),rgba(31,63,76,0.06)),repeating-linear-gradient(115deg,rgba(31,63,76,0.13)_0,rgba(31,63,76,0.13)_1px,transparent_1px,transparent_9px)]",
        overlay:
          "bg-[linear-gradient(90deg,transparent,rgba(46,107,140,0.12),transparent),radial-gradient(circle_at_70%_28%,rgba(255,255,255,0.48),transparent_22%)]",
      };
    case "uniformes":
      return {
        base:
          "bg-[linear-gradient(180deg,rgba(255,255,255,0.58),rgba(31,63,76,0.03)),repeating-linear-gradient(90deg,rgba(31,63,76,0.11)_0,rgba(31,63,76,0.11)_1px,transparent_1px,transparent_12px)]",
        overlay:
          "bg-[linear-gradient(180deg,transparent,rgba(31,63,76,0.07)),linear-gradient(90deg,rgba(46,107,140,0.08),transparent_36%)]",
      };
    default:
      return {
        base:
          "bg-[linear-gradient(180deg,rgba(255,255,255,0.66),rgba(46,107,140,0.06)),repeating-linear-gradient(135deg,rgba(46,107,140,0.12)_0,rgba(46,107,140,0.12)_1px,transparent_1px,transparent_10px)]",
        overlay:
          "bg-[radial-gradient(circle_at_78%_28%,rgba(255,255,255,0.42),transparent_20%),linear-gradient(90deg,rgba(31,63,76,0.05),transparent_46%)]",
      };
  }
}

export function FabricSwatch({ className, fabric }: FabricSwatchProps) {
  const swatchStyles = getSwatchStyles(fabric.categoria.slug);

  return (
    <div
      aria-hidden="true"
      className={cx(
        "relative aspect-[4/3] overflow-hidden border-b border-border bg-[#ebe8e0]",
        className,
      )}
    >
      <div className={cx("absolute inset-0", swatchStyles.base)} />
      <div className={cx("absolute inset-0 opacity-90", swatchStyles.overlay)} />
      <div className="absolute inset-x-5 top-5 h-px bg-[linear-gradient(90deg,rgba(31,63,76,0.12),rgba(31,63,76,0.42),transparent)]" />
      <div className="absolute inset-x-7 top-9 h-px bg-[linear-gradient(90deg,rgba(46,107,140,0.1),rgba(46,107,140,0.38),transparent)]" />
      <div className="absolute bottom-5 right-5 w-20 border border-border/80 bg-white/74 px-2 py-2">
        <div className="space-y-1.5">
          <div className="h-2 w-full bg-[#1f3f4c]/12" />
          <div className="h-2 w-3/4 bg-[#2e6b8c]/16" />
          <div className="h-2 w-2/3 bg-[#1f3f4c]/10" />
        </div>
      </div>
      <div className="absolute left-5 top-5 border border-border/70 bg-white/70 px-2 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-secondary">
        Referencia visual
      </div>
    </div>
  );
}
