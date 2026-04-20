import Image from "next/image";
import { taagHomeHeroImages } from "@/lib/taag-visuals";

const imageLayoutClasses = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "md:col-span-2",
  "",
  "",
];

export function HomeHeroImageMosaic() {
  return (
    <aside className="relative overflow-hidden rounded-[2.2rem] border border-brand-blue/10 bg-slate-950 p-4 shadow-[0_35px_100px_-55px_rgba(7,44,84,0.65)] sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-green/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 left-0 h-40 w-40 rounded-full bg-brand-blue/20 blur-3xl"
      />

      <div className="relative">
        <div className="mb-4 flex items-start justify-between gap-4 rounded-[1.6rem] border border-white/10 bg-white/6 px-4 py-3.5">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-emerald-300 uppercase">
              TAAG in view
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-white">
              A visual record of leadership, meetings, and institutional presence.
            </h2>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/8 px-3 py-2 text-right text-xs leading-5 text-slate-300">
            6 curated images
          </div>
        </div>

        <div className="grid auto-rows-[124px] grid-cols-2 gap-3 md:grid-cols-3 md:auto-rows-[118px]">
          {taagHomeHeroImages.map((image, index) => (
            <figure
              key={image.src}
              className={`group relative overflow-hidden rounded-[1.45rem] border border-white/10 bg-slate-900 ${imageLayoutClasses[index]}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index < 2}
                sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 26vw, (min-width: 768px) 30vw, 50vw"
                className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${image.imageClassName ?? "object-center"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
                  {image.title}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[1.4rem] border border-white/10 bg-white/8 px-4 py-4 text-sm leading-7 text-slate-300">
            Leadership and group imagery is used here as a credibility signal,
            showing TAAG in formal settings rather than as a decorative gallery.
          </div>
          <div className="rounded-[1.4rem] border border-white/10 bg-brand-green/10 px-4 py-4 text-sm leading-7 text-slate-200">
            The homepage hero now anchors the association in real meetings,
            representation, and civic-facing presence.
          </div>
        </div>
      </div>
    </aside>
  );
}
