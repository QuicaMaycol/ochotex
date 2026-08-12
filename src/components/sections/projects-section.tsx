import Image from "next/image";
import Link from "next/link";

import { projectsContent, type ProjectOption } from "@/data/projects";
import { buttonClassNames } from "@/components/ui/button";
import { cx } from "@/lib/utils/cx";

function getDesktopCardClasses(layout: ProjectOption["layout"]) {
  switch (layout) {
    case "wide":
      return "lg:col-span-7 lg:min-h-[18rem]";
    case "tall":
      return "lg:col-span-5 lg:row-span-2 lg:min-h-[37rem]";
    default:
      return "lg:col-span-7 lg:min-h-[17rem]";
  }
}

export function ProjectsSection() {
  return (
    <section id="proyectos" className="anchor-section space-y-7" aria-labelledby="proyectos-titulo">
      <div className="section-heading-block max-w-4xl">
        <p className="section-heading-eyebrow text-secondary">
          {projectsContent.eyebrow}
        </p>
        <h2
          id="proyectos-titulo"
          className="section-heading-title display-title text-3xl font-semibold text-foreground sm:text-4xl"
        >
          {projectsContent.title}
        </h2>
        <p className="section-heading-description text-sm text-text-muted sm:text-base">
          {projectsContent.description}
        </p>
      </div>

      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:pb-0">
        {projectsContent.options.map((option, index) => (
          <article
            key={option.id}
            className={cx(
              "group relative min-h-[22rem] w-[85vw] max-w-[23rem] shrink-0 snap-start overflow-hidden rounded-[1.75rem] border border-[#90abc0] bg-[#d6e1e9] shadow-[0_18px_38px_rgba(14,30,42,0.12)]",
              "motion-safe:animate-[fade-in_360ms_ease-out]",
              getDesktopCardClasses(option.layout),
              index === 0 ? "ml-0" : "",
              "lg:w-auto lg:max-w-none",
            )}
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <Image
              src={option.imageSrc}
              alt={option.imageAlt}
              fill
              sizes="(max-width: 1024px) 85vw, 33vw"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />

            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,22,31,0.12),rgba(10,22,31,0.16)_30%,rgba(10,22,31,0.76)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(46,107,140,0.22),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(191,222,209,0.14),transparent_24%)]" />

            <div className="absolute left-4 top-4 z-10 inline-flex rounded-full border border-white/28 bg-[rgba(9,20,29,0.42)] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/82 backdrop-blur-sm">
              {projectsContent.note}
            </div>

            <div className="absolute inset-x-0 bottom-0 z-10 space-y-4 px-5 py-5 text-white sm:px-6 sm:py-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold leading-tight text-white">{option.title}</h3>
                <p className="max-w-[28rem] text-sm leading-7 text-white/82">{option.description}</p>
              </div>

              <div className="overflow-hidden">
                <Link
                  href={option.href}
                  className={buttonClassNames({
                    variant: "secondary",
                    className:
                      "border-white/24 bg-white/14 text-white hover:border-white/40 hover:bg-white/18 hover:text-white motion-safe:translate-y-3 motion-safe:opacity-0 motion-safe:group-hover:translate-y-0 motion-safe:group-hover:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100",
                  })}
                >
                  Explorar solución
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
