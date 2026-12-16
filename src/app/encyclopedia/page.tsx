import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ALL_TEAS } from "@/data/teas";
import { resolveTeaImageMap } from "@/lib/teaImagesServer";
import { EncyclopediaClient } from "@/components/EncyclopediaClient";
import { TeaLeafDivider } from "@/components/TeaBrandIcons";

export const metadata: Metadata = {
  title: "TEA ENCYCLOPEDIA（紅茶図鑑）",
  description: `世界中の紅茶を${ALL_TEAS.length}種類以上収録。紅茶名、原産国、産地、香り、味わい、カテゴリーから検索・絞り込みができるオンライン紅茶図鑑です。`,
};

interface EncyclopediaPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    country?: string;
  }>;
}

async function EncyclopediaContent({ searchParams }: EncyclopediaPageProps) {
  const params = await searchParams;
  const imageMap = resolveTeaImageMap(ALL_TEAS);
  const initialQuery = params.q ?? "";
  const initialCategory = params.category ?? "すべて";
  const initialCountry = params.country ?? "すべて";

  return (
    <EncyclopediaClient
      key={`${initialQuery}::${initialCategory}::${initialCountry}`}
      teas={ALL_TEAS}
      imageMap={imageMap}
      initialQuery={initialQuery}
      initialCategory={initialCategory}
      initialCountry={initialCountry}
    />
  );
}

export default function EncyclopediaPage({
  searchParams,
}: EncyclopediaPageProps) {
  return (
    <div className="bg-[#F8F5EF] pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="font-script text-lg text-[#B59A68]">
            World Tea Index
          </p>
          <p className="font-display text-xs tracking-[0.34em] text-[#B59A68]">
            TEA ENCYCLOPEDIA
          </p>
          <h1 className="mt-3 font-retro-cute text-3xl sm:text-4xl lg:text-5xl font-medium tracking-wider text-[#49392D]">
            世界の紅茶図鑑
          </h1>
          <TeaLeafDivider className="mt-5" />
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#82796D]">
            世界各国の銘茶、単一茶園、季節のフラッシュ、国産和紅茶、伝統のブレンドまで
            {ALL_TEAS.length}種類を収録。香りや味わい、原産国から運命の一杯をお探しください。
          </p>
        </div>

        <div className="mt-12">
          <Suspense
            fallback={
              <div className="border border-[#E8E0D4] bg-[#FFFDF9] px-6 py-20 text-center text-sm text-[#82796D] rounded-[2px]">
                紅茶図鑑を読み込んでいます...
              </div>
            }
          >
            <EncyclopediaContent searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
