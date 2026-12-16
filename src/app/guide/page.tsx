import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { TEA_GUIDE_ARTICLES } from "@/data/guides";
import { SITE_IMAGES } from "@/data/siteImages";
import { EditorialImage } from "@/components/EditorialImage";
import { TeaLeafDivider } from "@/components/TeaBrandIcons";

export const metadata: Metadata = {
  title: "TEA GUIDE（紅茶の教科書・読み物）",
  description:
    "紅茶とは何か、歴史、製造工程、茶葉の等級、ストレート・ミルク・アイスティーの淹れ方、水質、保存方法、ペアリングまで10の特集記事で学びます。",
};

export default function GuidePage() {
  return (
    <div className="bg-[#F8F5EF] pt-20 pb-24">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-[#241B15] py-24 text-center text-[#FFFDF9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_IMAGES.guideBanner}
          alt="TEA GUIDE 紅茶の知識"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-[#1A130E]/60" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <p className="font-script text-xl text-[#E8D5B2]">
            Tea Salon Stories
          </p>
          <p className="font-display text-xs tracking-[0.36em] text-[#B59A68]">
            TEA GUIDE
          </p>
          <h1 className="mt-4 font-retro-cute text-3xl sm:text-5xl font-medium tracking-wider">
            紅茶を味わい尽くすための10章
          </h1>
          <div className="mx-auto my-6 h-px w-20 bg-[#B59A68]" />
          <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-[#E8E0D4]">
            茶葉の成り立ちから黄金比の抽出法、水質と保存、食卓を彩るペアリングまで。
            一冊の雑誌をめくるように、紅茶の本質をご案内します。
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pt-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sidebar TOC */}
          <aside className="lg:col-span-4">
            <div className="border border-[#E8E0D4] bg-[#FFFDF9] p-7 lg:sticky lg:top-28 rounded-[2px]">
              <div className="flex items-center gap-2 font-display text-xs tracking-[0.26em] text-[#B59A68]">
                <BookOpen className="h-4 w-4" />
                <span>TABLE OF CONTENTS</span>
              </div>
              <h2 className="mt-2 text-lg font-medium text-[#49392D]">特集目次</h2>
              <div className="my-4 h-px w-12 bg-[#B59A68]/60" />

              <nav aria-label="TEA GUIDE 目次">
                <ol className="space-y-2.5">
                  {TEA_GUIDE_ARTICLES.map((article) => (
                    <li key={article.id}>
                      <a
                        href={`#${article.id}`}
                        className="group flex items-baseline gap-3 border-b border-[#E8E0D4]/60 pb-2 text-sm transition-colors hover:text-[#B59A68]"
                      >
                        <span className="font-display text-xs tracking-wider text-[#B59A68]">
                          {article.number}
                        </span>
                        <span className="font-maru text-[#39332D] group-hover:text-[#B59A68]">
                          {article.titleJa}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-8 border-t border-[#E8E0D4] pt-6">
                <p className="text-xs leading-relaxed text-[#82796D]">
                  体系的に資格取得を目指したい方は、資格ガイドもご覧ください。
                </p>
                <Link
                  href="/qualification"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs tracking-[0.18em] text-[#49392D] hover:text-[#B59A68]"
                >
                  <span>TEA QUALIFICATION へ</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Magazine Articles */}
          <div className="space-y-14 lg:col-span-8">
            {TEA_GUIDE_ARTICLES.map((article) => (
              <article
                key={article.id}
                id={article.id}
                className="scroll-mt-28 border border-[#E8E0D4] bg-[#FFFDF9] p-6 sm:p-10 rounded-[2px]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-display text-xs tracking-[0.3em] text-[#B59A68]">
                    CHAPTER {article.number} — {article.titleEn}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#82796D]">
                    <Clock className="h-3.5 w-3.5 text-[#B59A68]" />
                    <span>読了目安 {article.readingTime}</span>
                  </span>
                </div>

                <h2 className="mt-3 font-retro-cute text-2xl sm:text-3xl font-medium text-[#49392D]">
                  {article.titleJa}
                </h2>
                <p className="mt-4 border-l-2 border-[#B59A68] pl-4 text-sm sm:text-base leading-[1.85] text-[#49392D]/90">
                  {article.lead}
                </p>

                <div className="mt-7 border border-[#E8E0D4] bg-[#F8F5EF] p-2">
                  <EditorialImage
                    src={article.image}
                    alt={article.titleJa}
                    aspectClassName="aspect-[16/9]"
                    labelOverlay={article.titleEn}
                  />
                </div>

                <div className="mt-8 space-y-8">
                  {article.sections.map((section) => (
                    <section key={section.heading}>
                      <h3 className="text-lg font-medium text-[#49392D]">
                        {section.heading}
                      </h3>
                      <div className="mt-3 space-y-4 text-sm sm:text-base leading-[1.95] text-[#39332D]/90">
                        {section.body.map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                      </div>

                      {section.highlights && section.highlights.length > 0 && (
                        <dl className="mt-6 space-y-3 border border-[#E8E0D4] bg-[#F8F5EF]/80 p-5">
                          {section.highlights.map((item) => (
                            <div
                              key={item.label}
                              className="grid gap-1 border-b border-[#E8E0D4]/70 pb-3 last:border-none last:pb-0 sm:grid-cols-12 sm:gap-4"
                            >
                              <dt className="text-xs font-semibold tracking-wider text-[#49392D] sm:col-span-4">
                                {item.label}
                              </dt>
                              <dd className="text-xs sm:text-sm leading-relaxed text-[#39332D]/90 sm:col-span-8">
                                {item.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </section>
                  ))}
                </div>
              </article>
            ))}

            <div className="pt-4 text-center">
              <TeaLeafDivider />
              <div className="mt-8">
                <Link
                  href="/encyclopedia"
                  className="inline-flex items-center gap-2 border border-[#49392D] bg-[#49392D] px-8 py-3.5 text-xs tracking-[0.22em] text-[#FFFDF9] transition-colors hover:bg-[#39332D]"
                >
                  <span>知識を片手に紅茶図鑑をめくる</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
