import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Tea } from "@/types/tea";
import { CATEGORY_FALLBACK_IMAGES } from "@/data/siteImages";
import { EditorialImage } from "@/components/EditorialImage";
import { FavoriteButton } from "@/components/FavoriteButton";

interface TeaCardProps {
  tea: Tea;
  resolvedImage?: string;
}

export function TeaCard({ tea, resolvedImage }: TeaCardProps) {
  const imageSrc = resolvedImage ?? CATEGORY_FALLBACK_IMAGES[tea.category] ?? tea.image;

  return (
    <article className="group flex flex-col border border-[#E8E0D4] bg-[#FFFDF9] rounded-[2px] transition-colors duration-300 hover:border-[#B59A68]">
      <div className="relative">
        <Link href={`/encyclopedia/${tea.id}`} className="block">
          <EditorialImage
            src={imageSrc}
            fallbackSrc={CATEGORY_FALLBACK_IMAGES[tea.category]}
            alt={`${tea.nameJa}（${tea.nameEn}）`}
            aspectClassName="aspect-[4/3]"
            labelOverlay={tea.nameEn}
          />
        </Link>
        <div className="absolute right-3 top-3 z-10">
          <FavoriteButton teaId={tea.id} teaName={tea.nameJa} variant="icon" />
        </div>
        <span className="font-maru absolute bottom-3 left-3 border border-[#E8E0D4]/80 bg-[#FFFDF9]/95 px-2.5 py-0.5 text-[11px] tracking-[0.12em] text-[#49392D]">
          {tea.country}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-1 flex items-center justify-between gap-2 text-[11px] tracking-[0.12em] text-[#82796D]">
          <span className="truncate">{tea.region}</span>
          <span className="font-maru shrink-0 text-[#B59A68]">{tea.classification}</span>
        </div>

        <Link href={`/encyclopedia/${tea.id}`} className="block">
          <h3 className="font-retro-cute text-lg font-medium leading-snug text-[#39332D] transition-colors group-hover:text-[#49392D]">
            {tea.nameJa}
          </h3>
          <p className="mt-0.5 font-display text-sm italic tracking-wide text-[#82796D]">
            {tea.nameEn}
          </p>
        </Link>

        <div className="my-4 h-px w-10 bg-[#B59A68]/60" />

        <p className="line-clamp-2 text-sm leading-relaxed text-[#39332D]/85">
          {tea.taste}
        </p>

        <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#E8E0D4]/70">
          <span className="font-maru text-xs tracking-wider text-[#82796D]">
            {tea.recommendedStyle.split("、")[0]}
          </span>
          <Link
            href={`/encyclopedia/${tea.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.15em] text-[#49392D] transition-colors hover:text-[#B59A68]"
          >
            <span>詳細を見る</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
