import { BrandLogo } from "@/components/shared/BrandLogo";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import type { WorkItem } from "@/data/work";

interface ConceptThumbnailProps {
  work: WorkItem;
  priority?: boolean;
}

export function ConceptThumbnail({ work, priority = false }: ConceptThumbnailProps) {
  if (work.slug === "the-beginning") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-paper p-3">
        <div className="grid flex-1 grid-cols-12 overflow-hidden rounded-[var(--radius-control)] border border-border bg-paper-raised">
          <div className="relative col-span-5 overflow-hidden bg-rose-soft">
            <EditorialPhoto
              mediaId="wedding-portrait"
              decorative
              priority={priority}
              sizes="(min-width: 1024px) 160px, 42vw"
              fallbackLabel="Wedding concept visual"
            />
          </div>
          <div className="col-span-7 flex flex-col justify-between p-3.5 text-primary">
            <BrandLogo variant="monogram" tone="plum" className="w-6" />
            <div>
              <p className="text-[11px] font-bold text-muted-foreground">
                Digital invitation
              </p>
              <p className="mt-1 font-display text-lg leading-tight text-primary">
                A story made for two.
              </p>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-[11px] text-primary">
              <span>01 Welcome</span>
              <span>02 Gather</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (work.slug === "a-life-well-celebrated") {
    return (
      <div
        data-surface="plum"
        className="flex h-full w-full flex-col justify-between bg-plum p-4 text-paper"
      >
        <div className="grid flex-1 grid-cols-12 items-center gap-3">
          <div className="col-span-6 pr-1">
            <p className="text-[11px] font-bold text-rose">Digital story</p>
            <p className="mt-1.5 font-display text-lg leading-tight text-paper">
              The chapters we carry.
            </p>
          </div>
          <div className="col-span-6 rounded-[var(--radius-control)] border border-paper/20 bg-paper p-3 text-primary">
            <p className="text-[10px] font-bold text-muted-foreground">
              Chapter
            </p>
            <p className="font-display text-2xl leading-none text-brass">01</p>
            <p className="mt-1.5 font-display text-sm leading-snug text-primary">
              Where it all began.
            </p>
          </div>
        </div>
        <div className="mt-3 flex justify-between border-t border-paper/20 pt-2 text-[11px] text-paper/85">
          <span>01 Beginnings</span>
          <span>02 Shared years</span>
          <span>03 Next</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-paper p-3">
      <div className="grid flex-1 grid-cols-12 overflow-hidden rounded-[var(--radius-control)] border border-border bg-sage">
        <div className="col-span-6 flex flex-col justify-between p-3.5 text-primary">
          <p className="text-[11px] font-bold text-primary">Event website</p>
          <p className="font-display text-lg leading-tight text-primary">
            A moment to gather.
          </p>
          <p className="text-[11px] text-primary">Agenda &amp; speaker guide</p>
        </div>
        <div className="relative col-span-6 overflow-hidden border-l border-border bg-sage-soft">
          <EditorialPhoto
            mediaId="corporate-auditorium"
            decorative
            priority={priority}
            sizes="(min-width: 1024px) 180px, 45vw"
            fallbackLabel="Corporate event visual"
          />
        </div>
      </div>
    </div>
  );
}
