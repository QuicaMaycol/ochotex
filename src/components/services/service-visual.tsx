import { DemoImagePanel } from "@/components/ui/demo-image-panel";
import { cx } from "@/lib/utils/cx";

type ServiceVisualProps = {
  className?: string;
  compact?: boolean;
};

export function ServiceVisual({ className, compact = false }: ServiceVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        "relative overflow-hidden border border-border bg-[#eef2f5]",
        compact ? "min-h-[13rem] sm:min-h-[14rem]" : "min-h-[16rem] sm:min-h-[17.5rem]",
        className,
      )}
    >
      <DemoImagePanel
        src="/demo/carousel/textil-demo-02.png"
        alt="Composicion textil demostrativa para la seccion de servicios."
        className="absolute inset-0 border-0"
        imageClassName={compact ? "scale-[1.08]" : "scale-[1.06]"}
      />
      <div className="absolute inset-x-0 top-0 h-[38%] border-b border-border/75 bg-[linear-gradient(180deg,rgba(31,63,76,0.08),rgba(31,63,76,0.02))]" />
      <div
        className={cx(
          "absolute border border-[#1f3f4c]/20 bg-[repeating-linear-gradient(135deg,rgba(31,63,76,0.12)_0,rgba(31,63,76,0.12)_2px,transparent_2px,transparent_10px)]",
          compact
            ? "left-4 top-4 h-24 w-36 sm:left-5 sm:w-40"
            : "left-5 top-5 h-28 w-44 sm:left-7 sm:top-7 sm:h-32 sm:w-52",
        )}
      />
      <div
        className={cx(
          "absolute border border-[#2e6b8c]/24 bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(46,107,140,0.08))]",
          compact
            ? "right-4 top-8 h-20 w-24 sm:w-28"
            : "right-4 top-9 h-24 w-28 sm:right-7 sm:h-28 sm:w-32",
        )}
      />
      <div className="absolute bottom-6 left-7 h-px w-[72%] bg-[linear-gradient(90deg,rgba(31,63,76,0.05),rgba(31,63,76,0.48),rgba(31,63,76,0.08))]" />
      <div className="absolute bottom-11 left-9 h-px w-[58%] bg-[linear-gradient(90deg,rgba(46,107,140,0.08),rgba(46,107,140,0.54),rgba(46,107,140,0.08))]" />
      <div className="absolute bottom-16 left-12 h-px w-[44%] bg-[linear-gradient(90deg,rgba(31,63,76,0.06),rgba(31,63,76,0.42),rgba(31,63,76,0.06))]" />
      <div className="absolute inset-y-0 right-[24%] w-px bg-[linear-gradient(180deg,transparent,rgba(31,63,76,0.18),transparent)]" />
      <div
        className={cx(
          "absolute border border-border bg-white/82 px-3 py-3 backdrop-blur-[1px]",
          compact ? "bottom-4 right-4 w-32" : "bottom-5 right-5 w-36 sm:w-40",
        )}
      >
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-secondary">
          Composicion textil
        </p>
        <div className="mt-3 space-y-2">
          <div className="h-2.5 w-full bg-[#1f3f4c]/14" />
          <div className="h-2.5 w-4/5 bg-[#2e6b8c]/20" />
          <div className="h-2.5 w-3/5 bg-[#1f3f4c]/10" />
        </div>
      </div>
    </div>
  );
}
