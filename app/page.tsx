import { PhotoStack } from "@/components/photo-stack";
import { PortfolioSections } from "@/components/portfolio-sections";
import {
  PHOTO_CARDS,
  PORTFOLIO_PROFILE,
  PROJECT_ITEMS,
  TIMELINE_ITEMS,
} from "@/lib/portfolio-data";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[624px] px-6 pt-8 pb-12">
      {/* Header */}
      <section>
        <h1 className="text-2xl font-bold tracking-tight sm:text-[26px]">
          {PORTFOLIO_PROFILE.name}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {PORTFOLIO_PROFILE.subtitle}
        </p>

        {/* Tilted Overlapping Interactive Cards */}
        <PhotoStack cards={PHOTO_CARDS} />
      </section>

      {/* Content Sections */}
      <PortfolioSections
        timeline={TIMELINE_ITEMS}
        projects={PROJECT_ITEMS}
      />
    </div>
  );
}
