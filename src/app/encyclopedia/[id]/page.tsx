import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Droplets, Flame, Sparkles, Utensils } from "lucide-react";
import { ALL_TEAS, getTeaById } from "@/data/teas";
import { CATEGORY_FALLBACK_IMAGES } from "@/data/siteImages";
import { resolveTeaImageMap } from "@/lib/teaImagesServer";
import { EditorialImage } from "@/components/EditorialImage";
import { FavoriteButton } from "@/components/FavoriteButton";
import { TeaCard } from "@/components/TeaCard";
import { TeaLeafDivider } from "@/components/TeaBrandIcons";

function displayField(value: string | undefined): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : "情報未確認";
}

export async function generateStaticParams() {
  return ALL_TEAS.map((tea) => ({ id: tea.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const tea = getTeaById(id);
  if (!tea) {
    return { title: "紅茶が見つかりません" };
  }
  return {
    title: `${tea.nameJa}（${tea.nameEn}）`,
    description: `${tea.country}・${tea.region}の紅茶「${tea.nameJa}」の詳細解説。香り、味わい、水色、適切な抽出温度と蒸らし時間、歴史、ペアリングをご紹介。`,
  };
}

async function TeaDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tea = getTeaById(id);

  if (!tea) {
    notFound();
  }

  const relatedTeas = ALL_TEAS.filter(
    (item) =>
      item.id !== tea.id &&
      (item.category === tea.category || item.country === tea.country)
  ).slice(0, 3);

  const imageMap = resolveTeaImageMap([tea, ...relatedTeas]);

  const tastingSpecs = [
    { label: "原産国", value: displayField(tea.country) },
    { label: "生産地域", value: displayField(tea.region) },
    { label: "カテゴリー", value: displayField(tea.category) },
    { label: "分類区分", value: displayField(tea.classification) },
    { label: "香り", value: displayField(tea.aroma) },
    { label: "味わい", value: displayField(tea.taste) },
    { label: "渋み", value: displayField(tea.astringency) },
    { label: "コク", value: displayField(tea.body) },
    { label: "水色（抽出したお茶の色）", value: displayField(tea.liquorColor) },
    { label: "収穫時期", value: displayField(tea.harvestSeason) },
  ];

  const brewingCards = [
    {
      icon: Sparkles,
      label: "おすすめの飲み方",
      value: displayField(tea.recommendedStyle),
    },
    {
      icon: Flame,
      label: "適切な抽出温度",
      value: displayField(tea.brewingTemperature),
    },
    {
      icon: Clock,
      label: "蒸らし時間",
      value: displayField(tea.brewingTime),
    },
    {
      icon: Droplets,
      label: "水色",
      value: displayField(tea.liquorColor),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="パンくずリスト" className="mb-8 flex flex-wrap items-center gap-2 text-xs tracking-wider text-[#82796D]">
          <Link href="/" className="hover:text-[#49392D]">
            HOME
          </Link>
          <span>/</span>
          <Link href="/encyclopedia" className="hover:text-[#49392D]">
            TEA ENCYCLOPEDIA
          </Link>
          <span>/</span>
          <span className="text-[#49392D]">{tea.nameJa}</span>
        </nav>

        {/* Main Header Split */}
        <div className="grid gap-10 border border-[#E8E0D4] bg-[#FFFDF9] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 rounded-[2px]">
          <div className="lg:col-span-5">
            <div className="border border-[#E8E0D4] p-2 bg-[#F8F5EF]">
              <EditorialImage
                src={imageMap[tea.id]}
                fallbackSrc={CATEGORY_FALLBACK_IMAGES[tea.category]}
                alt={`${tea.nameJa}（${tea.nameEn}）`}
                aspectClassName="aspect-[4/3]"
                labelOverlay={tea.nameEn}
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 px-1 text-[11px] tracking-wider text-[#82796D]">
              <span className="truncate">{tea.country} — {tea.region}</span>
              <span className="shrink-0 font-display uppercase">{tea.nameEn}</span>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.18em]">
              <span className="font-maru border border-[#B59A68] px-2.5 py-0.5 text-[#49392D]">
                {tea.category}
              </span>
              <span className="font-maru border border-[#E8E0D4] bg-[#F8F5EF] px-2.5 py-0.5 text-[#82796D]">
                {tea.classification}
              </span>
            </div>

            <h1 className="mt-4 font-retro-cute text-3xl sm:text-4xl font-medium leading-tight text-[#49392D]">
              {tea.nameJa}
            </h1>
            <p className="mt-2 font-display text-lg sm:text-xl italic tracking-wide text-[#82796D]">
              {tea.nameEn}
            </p>

            <div className="my-6 h-px w-16 bg-[#B59A68]" />

            <div>
              <h2 className="font-display text-xs tracking-[0.22em] text-[#B59A68]">
                CHARACTERISTICS — 茶葉の特徴
              </h2>
              <p className="mt-2 text-sm sm:text-base leading-[1.9] text-[#39332D]">
                {displayField(tea.description)}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <FavoriteButton teaId={tea.id} teaName={tea.nameJa} variant="pill" />
              <Link
                href="/encyclopedia"
                className="inline-flex items-center gap-2 border border-[#E8E0D4] px-5 py-2.5 text-sm tracking-wider text-[#82796D] transition-colors hover:border-[#B59A68] hover:text-[#49392D]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>図鑑一覧へ戻る</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Brewing Highlight Strip */}
        <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {brewingCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="border border-[#E8E0D4] bg-[#FFFDF9] p-5 rounded-[2px]"
              >
                <div className="flex items-center gap-2 text-xs tracking-wider text-[#B59A68]">
                  <Icon className="h-4 w-4" />
                  <span>{card.label}</span>
                </div>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#49392D]">
                  {card.value}
                </p>
              </div>
            );
          })}
        </section>

        {/* Detailed Tasting & Origin Ledger */}
        <section className="mt-10 border border-[#E8E0D4] bg-[#FFFDF9] p-6 sm:p-10 rounded-[2px]">
          <p className="font-display text-xs tracking-[0.28em] text-[#B59A68]">
            TASTING PROFILE & SPECIFICATIONS
          </p>
          <h2 className="mt-2 text-2xl font-medium text-[#49392D]">
            香味・産地データ詳細
          </h2>

          <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {tastingSpecs.map((spec) => (
              <div
                key={spec.label}
                className="border-b border-[#E8E0D4] pb-4"
              >
                <dt className="text-xs tracking-[0.16em] text-[#82796D]">
                  {spec.label}
                </dt>
                <dd className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#39332D]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* History & Pairing */}
        <section className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="border border-[#E8E0D4] bg-[#FFFDF9] p-6 sm:p-8 rounded-[2px]">
            <p className="font-display text-xs tracking-[0.26em] text-[#B59A68]">
              HISTORY & BACKGROUND
            </p>
            <h2 className="mt-2 text-xl font-medium text-[#49392D]">
              紅茶の歴史・背景
            </h2>
            <div className="my-4 h-px w-12 bg-[#B59A68]/60" />
            <p className="text-sm sm:text-base leading-[1.95] text-[#39332D]/90">
              {displayField(tea.history)}
            </p>
          </div>

          <div className="border border-[#E8E0D4] bg-[#FFFDF9] p-6 sm:p-8 rounded-[2px]">
            <div className="flex items-center gap-2 font-display text-xs tracking-[0.26em] text-[#B59A68]">
              <Utensils className="h-3.5 w-3.5" />
              <span>RECOMMENDED PAIRING</span>
            </div>
            <h2 className="mt-2 text-xl font-medium text-[#49392D]">
              おすすめのペアリング
            </h2>
            <div className="my-4 h-px w-12 bg-[#B59A68]/60" />
            <p className="text-sm sm:text-base leading-[1.95] text-[#39332D]/90">
              {displayField(tea.recommendedPairing)}
            </p>
          </div>
        </section>

        {/* Related Teas */}
        {relatedTeas.length > 0 && (
          <section className="mt-20">
            <div className="text-center">
              <p className="font-display text-xs tracking-[0.28em] text-[#B59A68]">
                RELATED TEAS
              </p>
              <h2 className="mt-2 font-retro-cute text-2xl font-medium text-[#49392D]">
                あわせて辿りたい関連銘柄
              </h2>
              <TeaLeafDivider className="mt-4" />
            </div>

            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTeas.map((related) => (
                <TeaCard
                  key={related.id}
                  tea={related}
                  resolvedImage={imageMap[related.id]}
                />
              ))}
            </div>
          </section>
        )}
    </div>
  );
}

export default function TeaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="bg-[#F8F5EF] pt-28 pb-24">
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="border border-[#E8E0D4] bg-[#FFFDF9] px-6 py-20 text-center text-sm text-[#82796D] rounded-[2px]">
              紅茶の詳細情報を読み込んでいます...
            </div>
          </div>
        }
      >
        <TeaDetailContent params={params} />
      </Suspense>
    </div>
  );
}
