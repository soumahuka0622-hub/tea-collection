import React from "react";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, ChevronDown, Compass, Globe2, Heart, Sparkles } from "lucide-react";
import { ALL_TEAS, FEATURED_TEAS } from "@/data/teas";
import { SITE_IMAGES } from "@/data/siteImages";
import { TEA_ORIGINS } from "@/data/origins";
import { TEA_GUIDE_ARTICLES } from "@/data/guides";
import { TEA_QUALIFICATIONS } from "@/data/qualifications";
import { resolveTeaImageMap } from "@/lib/teaImagesServer";
import { TeaCard } from "@/components/TeaCard";
import { TeaCrestIcon, TeaLeafDivider } from "@/components/TeaBrandIcons";
import { EditorialImage } from "@/components/EditorialImage";
import { TeaLiquidWave, TeaSteamWisps } from "@/components/TeaLiquidWave";

const TOP_ORIGINS_SHOWCASE = TEA_ORIGINS.slice(0, 6);

const FEATURED_EDITORIAL_GALLERY = [
  SITE_IMAGES.originBanner,
  SITE_IMAGES.heroMain,
  SITE_IMAGES.teaFallback,
  SITE_IMAGES.guideBanner,
  SITE_IMAGES.introduction,
  SITE_IMAGES.qualificationHero,
];

const ENCYCLOPEDIA_QUICK_LINKS = [
  { label: "ストレート向け", href: "/encyclopedia?q=%E3%82%B9%E3%83%88%E3%83%AC%E3%83%BC%E3%83%88" },
  { label: "ミルクティー向け", href: "/encyclopedia?q=%E3%83%9F%E3%83%AB%E3%82%AF" },
  { label: "日本の和紅茶", href: `/encyclopedia?category=${encodeURIComponent("日本の紅茶")}` },
  { label: "フレーバーティー", href: `/encyclopedia?category=${encodeURIComponent("フレーバーティー")}` },
  { label: "クラシックブレンド", href: `/encyclopedia?category=${encodeURIComponent("ブレンドティー")}` },
];

export default function HomePage() {
  const rawTeaImageMap = resolveTeaImageMap(FEATURED_TEAS);
  const teaImageMap: Record<string, string> = {};
  FEATURED_TEAS.forEach((tea, index) => {
    const resolved = rawTeaImageMap[tea.id];
    const hasCustomTeaImage = resolved?.startsWith("/images/teas/");
    teaImageMap[tea.id] = hasCustomTeaImage
      ? resolved
      : FEATURED_EDITORIAL_GALLERY[index % FEATURED_EDITORIAL_GALLERY.length];
  });

  const archivePillars = [
    {
      count: `${ALL_TEAS.length}+`,
      en: "FINE TEAS",
      ja: "世界の紅茶図鑑",
      href: "/encyclopedia",
    },
    {
      count: `${TEA_ORIGINS.length}`,
      en: "TEA ORIGINS",
      ja: "世界の主要産地",
      href: "/origin",
    },
    {
      count: `${TEA_GUIDE_ARTICLES.length}`,
      en: "TEA GUIDE",
      ja: "基礎知識・淹れ方",
      href: "/guide",
    },
    {
      count: `${TEA_QUALIFICATIONS.length}`,
      en: "QUALIFICATIONS",
      ja: "紅茶の資格ガイド",
      href: "/qualification",
    },
  ];

  return (
    <div className="bg-[#F8F5EF]">
      {/* 1. MAIN VISUAL */}
      <section className="relative flex min-h-[88vh] sm:min-h-[92vh] items-center justify-center overflow-hidden bg-[#241B15] pb-14 pt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_IMAGES.heroMain}
          alt="TEA COLLECTION メインビジュアル"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#1A130E]/70 via-[#1A130E]/45 to-[#1A130E]/80"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#B59A68]/20"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-[#FFFDF9]">
          <div className="mb-4 flex items-center justify-center gap-3 text-[#B59A68]">
            <span className="h-px w-8 sm:w-12 bg-[#B59A68]/60" />
            <TeaCrestIcon className="h-7 w-7 sm:h-8 sm:w-8" />
            <span className="h-px w-8 sm:w-12 bg-[#B59A68]/60" />
          </div>
          <p className="font-script text-xl sm:text-2xl text-[#E8D5B2]/90">
            Afternoon Tea Archive
          </p>
          <p className="mt-1 font-display text-xs sm:text-sm tracking-[0.42em] text-[#B59A68]">
            THE WORLD OF FINE TEA
          </p>
          <h1 className="mt-4 sm:mt-5 font-display text-4xl sm:text-6xl md:text-7xl font-medium tracking-[0.16em] sm:tracking-[0.18em] text-[#FFFDF9]">
            TEA COLLECTION
          </h1>
          <div className="mx-auto my-6 sm:my-7 h-px w-24 bg-[#B59A68]" />
          <p className="font-retro-cute text-base sm:text-xl tracking-[0.16em] sm:tracking-[0.18em] text-[#F8F5EF]">
            世界の紅茶を知り、味わい、楽しむ。
          </p>
          <p className="mx-auto mt-4 sm:mt-5 max-w-xl text-xs sm:text-sm leading-relaxed tracking-wider text-[#E8E0D4]/90">
            世界各地の銘茶、単一茶園、伝統の工夫紅茶、日本の和紅茶まで。
            {ALL_TEAS.length}種類以上の茶葉を体系的に編纂したオンライン紅茶図鑑。
          </p>
          <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/encyclopedia"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 border border-[#B59A68] bg-[#49392D]/90 px-8 py-4 text-xs sm:text-sm tracking-[0.22em] text-[#FFFDF9] transition-all duration-300 hover:bg-[#B59A68] hover:text-[#241B15]"
            >
              <span>紅茶図鑑を見る</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/origin"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 border border-[#E8E0D4]/45 bg-[#1A130E]/45 px-7 py-4 text-xs sm:text-sm tracking-[0.2em] text-[#F8F5EF] backdrop-blur-xs transition-all duration-300 hover:border-[#B59A68] hover:text-[#B59A68]"
            >
              <Globe2 className="h-4 w-4 text-[#B59A68]" />
              <span>産地から探す</span>
            </Link>
          </div>
        </div>

        <TeaSteamWisps />

        <a
          href="#introduction"
          aria-label="イントロダクションへスクロール"
          className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[#E8E0D4]/75 transition-colors hover:text-[#B59A68] sm:flex"
        >
          <span className="font-display text-[10px] tracking-[0.34em]">SCROLL</span>
          <ChevronDown className="h-4 w-4" />
        </a>
      </section>

      {/* ARCHIVE PILLARS BAR */}
      <section
        aria-label="アーカイブ収録概要"
        className="border-y border-[#B59A68]/35 bg-[#32261D] text-[#F8F5EF]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#B59A68]/20 lg:grid-cols-4 lg:divide-y-0">
          {archivePillars.map((pillar) => (
            <Link
              key={pillar.href}
              href={pillar.href}
              className="group flex flex-col items-center justify-center px-4 py-5 sm:py-6 text-center transition-colors hover:bg-[#49392D]/70"
            >
              <span className="font-display text-2xl sm:text-3xl font-medium tracking-[0.12em] text-[#B59A68]">
                {pillar.count}
              </span>
              <span className="mt-1 font-display text-[10px] tracking-[0.26em] text-[#E8E0D4]/80">
                {pillar.en}
              </span>
              <span className="mt-1 font-maru text-xs tracking-wider text-[#FFFDF9] transition-colors group-hover:text-[#B59A68]">
                {pillar.ja}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. INTRODUCTION */}
      <section id="introduction" className="scroll-mt-20 mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-display text-xs tracking-[0.3em] text-[#B59A68]">
              INTRODUCTION
            </p>
            <h2 className="mt-4 font-retro-cute text-2xl sm:text-3xl lg:text-4xl font-medium leading-relaxed tracking-wide text-[#49392D]">
              一杯の紅茶から、
              <br />
              世界を旅する。
            </h2>
            <div className="my-7 h-px w-16 bg-[#B59A68]" />
            <div className="space-y-5 text-sm sm:text-base leading-[2] text-[#39332D]/90">
              <p>
                ヒマラヤの霧深い高地で春を告げるダージリン、モンスーンの風が磨くセイロン、
                数百年の伝統を受け継ぐ中国の工夫紅茶、そして四季の繊細さを映す日本の和紅茶。
              </p>
              <p>
                同じ「カメリア・シネンシス」というひとつの植物から生まれながら、
                土地の標高、気候、製茶師の手仕事によって、紅茶は驚くほど豊かな表情を見せます。
                TEA COLLECTION は、その一杯の背後にある風土と物語を静かに紐解くオンライン紅茶図鑑です。
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-[#B59A68] pb-1 text-xs tracking-[0.2em] text-[#49392D] transition-colors hover:text-[#B59A68]"
              >
                <span>当図鑑の編集方針について</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#E8E0D4] bg-[#FFFDF9] p-3 sm:p-4 shadow-[0_12px_36px_rgba(73,57,45,0.06)]">
              <EditorialImage
                src={SITE_IMAGES.introduction}
                alt="上質な紅茶の茶葉"
                aspectClassName="aspect-[4/3]"
              />
              <div className="flex items-center justify-between pt-3 px-1 text-[11px] tracking-[0.18em] text-[#82796D]">
                <span className="font-display">CAMELLIA SINENSIS</span>
                <span>厳選された世界の茶葉を収録</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED TEA */}
      <section id="featured" className="scroll-mt-20 border-y border-[#E8E0D4] bg-[#FFFDF9] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <p className="font-script text-lg text-[#B59A68]">
              Curated Selections
            </p>
            <p className="font-display text-xs tracking-[0.32em] text-[#B59A68]">
              FEATURED TEA
            </p>
            <h2 className="mt-3 font-retro-cute text-2xl sm:text-3xl font-medium tracking-wider text-[#49392D]">
              世界を代表する珠玉の銘茶
            </h2>
            <TeaLeafDivider className="mt-5" />
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#82796D]">
              初めての一杯にも、比較テイスティングの基準としても押さえておきたい、世界の代表的な6つの銘茶をご紹介します。
            </p>
          </div>

          <div className="mt-12 sm:mt-14 grid gap-7 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_TEAS.map((tea) => (
              <TeaCard
                key={tea.id}
                tea={tea}
                resolvedImage={teaImageMap[tea.id]}
              />
            ))}
          </div>

          <div className="mt-12 sm:mt-14 text-center">
            <Link
              href="/encyclopedia"
              className="inline-flex items-center gap-3 border border-[#49392D] px-8 py-3.5 text-xs tracking-[0.22em] text-[#49392D] transition-colors hover:bg-[#49392D] hover:text-[#FFFDF9]"
            >
              <span>全{ALL_TEAS.length}種類の紅茶図鑑へ</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. TEA BY ORIGIN */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E8E0D4] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-xs tracking-[0.32em] text-[#B59A68]">
              TEA BY ORIGIN
            </p>
            <h2 className="mt-3 font-retro-cute text-2xl sm:text-3xl font-medium tracking-wider text-[#49392D]">
              産地から紅茶を巡る
            </h2>
          </div>
          <Link
            href="/origin"
            className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#49392D] transition-colors hover:text-[#B59A68]"
          >
            <span>全{TEA_ORIGINS.length}の紅茶産地ガイドを見る</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 sm:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOP_ORIGINS_SHOWCASE.map((origin) => {
            const originTeaCount = ALL_TEAS.filter((tea) =>
              tea.country.includes(origin.encyclopediaCountryFilter)
            ).length;
            return (
              <Link
                key={origin.id}
                href={`/encyclopedia?country=${encodeURIComponent(origin.encyclopediaCountryFilter)}`}
                className="group flex flex-col justify-between border border-[#E8E0D4] bg-[#FFFDF9] p-6 sm:p-7 rounded-[2px] transition-all duration-300 hover:border-[#B59A68] hover:shadow-[0_8px_28px_rgba(73,57,45,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs tracking-[0.26em] text-[#B59A68]">
                      {origin.nameEn}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] tracking-wider text-[#82796D]">
                        {originTeaCount}銘柄
                      </span>
                      <Globe2 className="h-4 w-4 text-[#82796D] transition-colors group-hover:text-[#B59A68]" />
                    </div>
                  </div>
                  <h3 className="mt-2 font-retro-cute text-xl font-medium text-[#49392D]">
                    {origin.nameJa}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#82796D]">
                    {origin.tagline}
                  </p>
                  <div className="my-4 h-px w-10 bg-[#E8E0D4] transition-colors group-hover:bg-[#B59A68]" />
                  <p className="text-xs leading-relaxed text-[#39332D]/85 line-clamp-3">
                    {origin.characteristics}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs tracking-[0.18em] text-[#49392D] group-hover:text-[#B59A68]">
                  <span>{origin.nameJa}の紅茶を見る</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. TEA ENCYCLOPEDIA BANNER */}
      <TeaLiquidWave className="-mb-px" />
      <section className="relative overflow-hidden border-y border-[#B59A68]/40 bg-[#49392D] text-[#FFFDF9]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 sm:gap-12 px-6 py-16 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <p className="font-display text-xs tracking-[0.34em] text-[#B59A68]">
              TEA ENCYCLOPEDIA
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[0.12em]">
              OVER {ALL_TEAS.length} FINE TEAS
            </h2>
            <p className="mt-4 font-retro-cute text-base sm:text-lg tracking-wider text-[#F8F5EF]">
              {ALL_TEAS.length}種類以上の紅茶を、産地・香り・味わいから自在に検索
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-[1.9] text-[#E8E0D4]/85">
              単一産地銘茶、季節のフラッシュ、名門シングルエステート、国産和紅茶、伝統の工夫紅茶、
              クラシックブレンド、フレーバーティーまで。明確な分類基準のもとで整理されたデータベースから、
              いま飲みたい一杯をお探しいただけます。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/encyclopedia"
                className="inline-flex items-center gap-2.5 border border-[#B59A68] bg-[#B59A68] px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-[#241B15] transition-colors hover:bg-[#FFFDF9]"
              >
                <span>図鑑を開く</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/favorites"
                className="inline-flex items-center gap-2 border border-[#E8E0D4]/40 px-6 py-3.5 text-xs tracking-[0.2em] text-[#FFFDF9] transition-colors hover:border-[#B59A68] hover:text-[#B59A68]"
              >
                <Heart className="h-3.5 w-3.5 text-[#B59A68]" />
                <span>お気に入り一覧</span>
              </Link>
            </div>

            <div className="mt-7 border-t border-[#B59A68]/25 pt-5">
              <p className="mb-2.5 font-display text-[10px] tracking-[0.26em] text-[#B59A68]">
                QUICK FILTER BY STYLE & CATEGORY
              </p>
              <div className="flex flex-wrap gap-2">
                {ENCYCLOPEDIA_QUICK_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="font-maru border border-[#E8E0D4]/25 bg-[#392C22]/80 px-3 py-1.5 text-xs tracking-wider text-[#E8E0D4] transition-colors hover:border-[#B59A68] hover:text-[#FFFDF9]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#B59A68]/50 bg-[#392C22] p-3">
              <EditorialImage
                src={SITE_IMAGES.encyclopediaBanner}
                alt="紅茶図鑑イメージ"
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. TEA KNOWLEDGE (TEA GUIDE & TEA QUALIFICATION) */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8 lg:py-28">
        <div className="text-center">
          <p className="font-display text-xs tracking-[0.32em] text-[#B59A68]">
            TEA KNOWLEDGE
          </p>
          <h2 className="mt-3 font-retro-cute text-2xl sm:text-3xl font-medium tracking-wider text-[#49392D]">
            紅茶を深く学び、極める
          </h2>
          <TeaLeafDivider className="mt-5" />
        </div>

        <div className="mt-12 sm:mt-14 grid gap-8 lg:grid-cols-2">
          <article className="group flex flex-col border border-[#E8E0D4] bg-[#FFFDF9] rounded-[2px]">
            <EditorialImage
              src={SITE_IMAGES.guideBanner}
              alt="TEA GUIDE 紅茶の淹れ方と基礎知識"
              aspectClassName="aspect-[16/10]"
            />
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex items-center gap-2 font-display text-xs tracking-[0.26em] text-[#B59A68]">
                <BookOpen className="h-4 w-4" />
                <span>TEA GUIDE</span>
              </div>
              <h3 className="mt-3 font-retro-cute text-xl sm:text-2xl font-medium text-[#49392D]">
                紅茶の基礎知識・淹れ方・ペアリング
              </h3>
              <p className="mt-4 text-sm leading-[1.9] text-[#39332D]/85">
                「紅茶とは何か」から歴史、製造工程、茶葉の等級、ストレート・ミルク・アイスティーの淹れ方、
                水質や保存方法まで{TEA_GUIDE_ARTICLES.length}のテーマを雑誌のように読み解きます。
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href="/guide#manufacturing-process"
                  className="font-maru border border-[#E8E0D4] bg-[#F8F5EF] px-2.5 py-1 text-[11px] text-[#49392D] transition-colors hover:border-[#B59A68]"
                >
                  紅茶の製造工程
                </Link>
                <Link
                  href="/guide#brewing-straight-tea"
                  className="font-maru border border-[#E8E0D4] bg-[#F8F5EF] px-2.5 py-1 text-[11px] text-[#49392D] transition-colors hover:border-[#B59A68]"
                >
                  ストレートティーの淹れ方
                </Link>
                <Link
                  href="/guide#brewing-milk-tea"
                  className="font-maru border border-[#E8E0D4] bg-[#F8F5EF] px-2.5 py-1 text-[11px] text-[#49392D] transition-colors hover:border-[#B59A68]"
                >
                  ミルクティーの淹れ方
                </Link>
              </div>
              <div className="mt-auto pt-6">
                <Link
                  href="/guide"
                  className="inline-flex items-center gap-2 border-b border-[#B59A68] pb-1 text-xs tracking-[0.2em] text-[#49392D] transition-colors hover:text-[#B59A68]"
                >
                  <span>TEA GUIDE を読む</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>

          <article className="group flex flex-col border border-[#E8E0D4] bg-[#FFFDF9] rounded-[2px]">
            <EditorialImage
              src={SITE_IMAGES.qualificationHero}
              alt="TEA QUALIFICATION 紅茶の資格を学ぶ"
              aspectClassName="aspect-[16/10]"
            />
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex items-center gap-2 font-display text-xs tracking-[0.26em] text-[#B59A68]">
                <Award className="h-4 w-4" />
                <span>TEA QUALIFICATION</span>
              </div>
              <h3 className="mt-3 font-retro-cute text-xl sm:text-2xl font-medium text-[#49392D]">
                紅茶の資格・検定ガイド
              </h3>
              <p className="mt-4 text-sm leading-[1.9] text-[#39332D]/85">
                紅茶検定、ティーインストラクター、ティーアドバイザー、ティースペシャリスト、ティーアナリスト。
                {TEA_QUALIFICATIONS.length}つの主要資格を公式情報に基づき比較・解説し、目的別のロードマップをご案内します。
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href="/qualification/koucha-kentei"
                  className="font-maru border border-[#E8E0D4] bg-[#F8F5EF] px-2.5 py-1 text-[11px] text-[#49392D] transition-colors hover:border-[#B59A68]"
                >
                  紅茶検定
                </Link>
                <Link
                  href="/qualification/tea-instructor"
                  className="font-maru border border-[#E8E0D4] bg-[#F8F5EF] px-2.5 py-1 text-[11px] text-[#49392D] transition-colors hover:border-[#B59A68]"
                >
                  ティーインストラクター
                </Link>
                <Link
                  href="/qualification/tea-adviser"
                  className="font-maru border border-[#E8E0D4] bg-[#F8F5EF] px-2.5 py-1 text-[11px] text-[#49392D] transition-colors hover:border-[#B59A68]"
                >
                  ティーアドバイザー
                </Link>
              </div>
              <div className="mt-auto pt-6 flex flex-wrap gap-6">
                <Link
                  href="/qualification"
                  className="inline-flex items-center gap-2 border-b border-[#B59A68] pb-1 text-xs tracking-[0.2em] text-[#49392D] transition-colors hover:text-[#B59A68]"
                >
                  <span>資格ガイドを見る</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/origin"
                  className="inline-flex items-center gap-2 border-b border-[#E8E0D4] pb-1 text-xs tracking-[0.2em] text-[#82796D] transition-colors hover:border-[#B59A68] hover:text-[#49392D]"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>世界の産地を知る</span>
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 7. SALON CLOSING INVITATION */}
      <section className="relative border-t border-[#E8E0D4] bg-[#FFFDF9] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Sparkles className="mx-auto h-5 w-5 text-[#B59A68]" />
          <p className="mt-3 font-script text-lg text-[#B59A68]">
            Salon Invitation
          </p>
          <p className="font-display text-xs tracking-[0.34em] text-[#B59A68]">
            YOUR PERSONAL TEA ARCHIVE
          </p>
          <h2 className="mt-3 font-retro-cute text-2xl sm:text-3xl font-medium tracking-wider text-[#49392D]">
            お気に入りの一杯を、あなたの書庫へ。
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-[1.9] text-[#82796D]">
            図鑑で見つけた気になる銘柄はハートマークからいつでも保存できます。
            テイスティングの記録や次のお取り寄せの参考に、自分だけの紅茶コレクションをお愉しみください。
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/favorites"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-[#49392D] bg-[#49392D] px-7 py-3.5 text-xs tracking-[0.2em] text-[#FFFDF9] transition-colors hover:bg-[#39332D]"
            >
              <Heart className="h-3.5 w-3.5 text-[#B59A68]" />
              <span>お気に入りコレクションを見る</span>
            </Link>
            <Link
              href="/about"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-[#B59A68] px-7 py-3.5 text-xs tracking-[0.2em] text-[#49392D] transition-colors hover:bg-[#F8F5EF]"
            >
              <span>TEA COLLECTION について</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
