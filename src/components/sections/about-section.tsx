import { DemoImagePanel } from "@/components/ui/demo-image-panel";
import { aboutContent, type AboutGalleryItem, type AboutSplitBlock } from "@/data/about";

function AboutSplitSection({
  block,
  imageFirst = false,
}: {
  block: AboutSplitBlock;
  imageFirst?: boolean;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
      <div className={imageFirst ? "lg:order-1" : "lg:order-2"}>
        <DemoImagePanel
          src={block.image.src}
          alt={block.image.alt}
          label={aboutContent.demoLabel}
          caption={block.image.caption}
          className="min-h-[18rem] rounded-[1.8rem] border-[#aac0cf]/80 bg-[#d7e2ea] shadow-[0_18px_40px_rgba(16,34,48,0.12)]"
          imageClassName="object-cover transition-transform duration-300 ease-out motion-safe:hover:scale-[1.035] motion-reduce:transition-none"
        />
      </div>

      <div
        className={[
          "space-y-5 rounded-[1.8rem] border border-[#9fb9ca]",
          "bg-[linear-gradient(155deg,rgba(244,249,252,0.98),rgba(227,237,243,0.96)_58%,rgba(214,227,236,0.98))]",
          "px-5 py-6 shadow-[0_16px_34px_rgba(16,34,48,0.08)] motion-safe:animate-[fade-in_320ms_ease-out]",
          "sm:px-6 sm:py-7",
          imageFirst ? "lg:order-2" : "lg:order-1",
        ].join(" ")}
      >
        <div className="space-y-3">
          <p className="section-heading-eyebrow text-[#325a73]">{block.eyebrow}</p>
          <h3 className="display-title text-2xl font-semibold text-foreground sm:text-[2rem]">
            {block.title}
          </h3>
          <p className="text-sm leading-7 text-text-muted sm:text-base">{block.description}</p>
        </div>

        <ul className="grid gap-3">
          {block.points.map((point) => (
            <li
              key={point}
              className="rounded-[1.15rem] border border-[#bfded1]/75 bg-[linear-gradient(180deg,rgba(248,251,253,0.94),rgba(236,244,248,0.94))] px-4 py-3 text-sm leading-7 text-text-muted"
            >
              {point}
            </li>
          ))}
        </ul>

        <p className="text-sm leading-7 text-[#4a6578]">{block.note}</p>
      </div>
    </div>
  );
}

function GalleryCard({ item }: { item: AboutGalleryItem }) {
  return (
    <article className="group relative overflow-hidden rounded-[1.65rem] border border-[#aac0cf] bg-[#dce5eb] shadow-[0_18px_38px_rgba(20,44,64,0.1)]">
      <div className="relative min-h-[18rem]">
        <DemoImagePanel
          src={item.image.src}
          alt={item.image.alt}
          label={aboutContent.demoLabel}
          caption={item.image.caption}
          className="absolute inset-0 border-0"
          imageClassName="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05] group-hover:translate-y-[-0.15rem] motion-reduce:transition-none motion-reduce:group-hover:transform-none"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,17,23,0.08),rgba(9,17,23,0.2)_45%,rgba(9,17,23,0.62)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 z-10 space-y-2 px-5 py-5 text-white">
          <h3 className="text-xl font-semibold text-white">{item.title}</h3>
          <p className="text-sm leading-6 text-white/84">{item.description}</p>
        </div>
      </div>
    </article>
  );
}

export function AboutSection() {
  return (
    <section id="nosotros" className="anchor-section space-y-8 sm:space-y-10" aria-labelledby="nosotros-titulo">
      <div className="section-heading-block max-w-4xl">
        <p className="section-heading-eyebrow text-secondary">{aboutContent.sectionEyebrow}</p>
        <h2
          id="nosotros-titulo"
          className="section-heading-title display-title text-3xl font-semibold text-foreground sm:text-4xl lg:text-[2.95rem]"
        >
          {aboutContent.sectionTitle}
        </h2>
        <p className="section-heading-description text-sm text-text-muted sm:text-base">
          {aboutContent.sectionDescription}
        </p>
      </div>

      <AboutSplitSection block={aboutContent.mission} />
      <AboutSplitSection block={aboutContent.vision} imageFirst />

      <div className="space-y-5">
        <div className="section-heading-block max-w-4xl">
          <p className="section-heading-eyebrow text-secondary">{aboutContent.galleryEyebrow}</p>
          <h3 className="section-heading-title display-title text-2xl font-semibold text-foreground sm:text-[2rem]">
            {aboutContent.galleryTitle}
          </h3>
          <p className="section-heading-description text-sm text-text-muted sm:text-base">
            {aboutContent.galleryDescription}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {aboutContent.galleryItems.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
