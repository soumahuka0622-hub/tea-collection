import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { TEA_ORIGINS } from "@/data/origins";
import { SITE_IMAGES } from "@/data/siteImages";
import { EditorialImage } from "@/components/EditorialImage";
import { TeaLeafDivider } from "@/components/TeaBrandIcons";

export const metadata: Metadata = {
  title: "TEA ORIGIN（世界の紅茶産地）",
  description:
    "インド、スリランカ、中国、日本、ネパール、ケニア、台湾、インドネシア、バングラデシュ、トルコなど世界の紅茶産地の歴史と特徴を紹介。",
};

export default function OriginPage() {
  return (
    <div className="bg-[#F8F5EF] pt-20 pb-24">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#241B15] py-24 text-center text-[#FFFDF9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_IMAGES.originBanner}
          alt="世界の紅茶産地"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-[#1A130E]/55" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <p className="font-script text-xl text-[#E8D5B2]">
            World Tea Atlas
          </p>
          <p className="font-display text-xs tracking-[0.36em] text-[#B59A68]">
            TEA ORIGIN
          </p>
          <h1 className="mt-4 font-retro-cute text-3xl sm:text-5xl font-medium tracking-wider">
            世界の紅茶産地を巡る
          </h1>
          <div className="mx-auto my-6 h-px w-20 bg-[#B59A68]" />
          <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-[#E8E0D4]">
            標高、季節風、土壌、そして製茶の歴史。
            11の地域ごとの風土が茶葉にもたらす個性を紐解きます。
          </p>
        </div>
      </section>

      {/* Country Quick Index */}
      <nav
        aria-label="紅茶産地目次"
        className="border-b border-[#E8E0D4] bg-[#FFFDF9]"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-6 py-5 lg:px-8">
          {TEA_ORIGINS.map((origin) => (
            <a
              key={origin.id}
              href={`#${origin.id}`}
              className="font-maru border border-[#E8E0D4] bg-[#F8F5EF] px-3.5 py-1.5 text-xs tracking-wider text-[#49392D] transition-colors hover:border-[#B59A68] hover:bg-[#49392D] hover:text-[#FFFDF9]"
            >
              {origin.nameJa}
            </a>
          ))}
        </div>
      </nav>

      {/* Country Sections */}
      <div className="mx-auto max-w-7xl space-y-16 px-6 pt-16 lg:px-8">
        {TEA_ORIGINS.map((origin, idx) => (
          <article
            key={origin.id}
            id={origin.id}
            className="scroll-mt-28 border border-[#E8E0D4] bg-[#FFFDF9] p-6 sm:p-10 lg:p-12 rounded-[2px]"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="border border-[#E8E0D4] bg-[#F8F5EF] p-2">
                  <EditorialImage
                    src={origin.image}
                    alt={`${origin.nameJa}の紅茶産地イメージ`}
                    aspectClassName="aspect-[4/3]"
                    labelOverlay={origin.nameEn}
                  />
                </div>

                <div className="mt-6 border border-[#E8E0D4] bg-[#F8F5EF]/70 p-5">
                  <p className="font-display text-[11px] tracking-[0.22em] text-[#B59A68]">
                    HARVEST SEASON
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#39332D]">
                    {origin.harvestSeason}
                  </p>
                </div>
              </div>

              <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-3">
                  <span className="font-display text-xs tracking-[0.3em] text-[#B59A68]">
                    {String(idx + 1).padStart(2, "0")} — {origin.nameEn}
                  </span>
                </div>
                <h2 className="mt-2 font-retro-cute text-2xl sm:text-3xl font-medium text-[#49392D]">
                  {origin.nameJa}
                </h2>
                <p className="mt-2 text-sm text-[#82796D]">{origin.tagline}</p>

                <div className="my-6 h-px w-16 bg-[#B59A68]" />

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.18em] text-[#49392D]">
                      紅茶の歴史
                    </h3>
                    <p className="mt-2 text-sm leading-[1.9] text-[#39332D]/90">
                      {origin.history}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.18em] text-[#49392D]">
                      茶葉と味わいの特徴
                    </h3>
                    <p className="mt-2 text-sm leading-[1.9] text-[#39332D]/90">
                      {origin.characteristics}
                    </p>
                  </div>

                  <div className="grid gap-6 border-t border-[#E8E0D4] pt-6 sm:grid-cols-2">
                    <div>
                      <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#49392D]">
                        <MapPin className="h-3.5 w-3.5 text-[#B59A68]" />
                        <span>主要産地</span>
                      </h3>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#39332D]/90">
                        {origin.majorRegions.map((region) => (
                          <li key={region} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#B59A68]" />
                            <span>{region}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold tracking-[0.16em] text-[#49392D]">
                        代表的な銘柄
                      </h3>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#39332D]/90">
                        {origin.representativeTeas.map((rep) => (
                          <li key={rep} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#49392D]" />
                            <span>{rep}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-2">
                  <Link
                    href={`/encyclopedia?country=${encodeURIComponent(origin.encyclopediaCountryFilter)}`}
                    className="inline-flex items-center gap-2 border border-[#49392D] px-6 py-3 text-xs tracking-[0.2em] text-[#49392D] transition-colors hover:bg-[#49392D] hover:text-[#FFFDF9]"
                  >
                    <span>{origin.nameJa}の銘柄を図鑑で探す</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}

        <div className="pt-4 text-center">
          <TeaLeafDivider />
        </div>
      </div>
    </div>
  );
}
