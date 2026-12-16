import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Compass, ExternalLink, Info } from "lucide-react";
import {
  QUALIFICATION_INFO_CONFIRMED_DATE,
  QUALIFICATION_RECOMMENDATIONS,
  QUALIFICATION_ROADMAP,
  TEA_QUALIFICATIONS,
} from "@/data/qualifications";
import { SITE_IMAGES } from "@/data/siteImages";
import { TeaLeafDivider } from "@/components/TeaBrandIcons";

export const metadata: Metadata = {
  title: "TEA QUALIFICATION（紅茶の資格を学ぶ）",
  description:
    "紅茶検定、日本紅茶協会認定ティーインストラクター、ティーアドバイザー、ティースペシャリスト、ティーアナリストの比較、目的別おすすめ、取得ロードマップを公式情報に基づき紹介。",
};

export default function QualificationPage() {
  const qualificationById = new Map(TEA_QUALIFICATIONS.map((q) => [q.id, q]));

  return (
    <div className="bg-[#F8F5EF] pt-20 pb-24">
      {/* Hero Banner */}
      <section className="relative flex min-h-[62vh] items-center justify-center overflow-hidden bg-[#1D1611] py-24 text-center text-[#FFFDF9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_IMAGES.qualificationHero}
          alt="TEA QUALIFICATION 紅茶の資格を学ぶ"
          className="absolute inset-0 h-full w-full object-cover opacity-65"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#16100C]/65 via-[#16100C]/50 to-[#16100C]/80"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <p className="font-script text-xl text-[#E8D5B2]">
            Academy &amp; Mastery
          </p>
          <p className="font-display text-sm sm:text-base tracking-[0.38em] text-[#B59A68]">
            TEA QUALIFICATION
          </p>
          <h1 className="mt-4 font-retro-cute text-3xl sm:text-5xl font-medium tracking-[0.12em]">
            紅茶の資格を学ぶ
          </h1>
          <div className="mx-auto my-6 h-px w-20 bg-[#B59A68]" />
          <p className="font-display text-lg sm:text-2xl italic tracking-wide text-[#F8F5EF]">
            Learn, Discover and Become a Tea Professional.
          </p>
          <p className="mt-3 text-sm sm:text-base tracking-[0.18em] text-[#E8E0D4]">
            紅茶を学び、知識を深め、資格を取得する。
          </p>
          <p className="mt-6 inline-flex items-center gap-2 border border-[#B59A68]/50 bg-[#1A130E]/60 px-4 py-1.5 text-[11px] tracking-wider text-[#E8E0D4]">
            <Info className="h-3.5 w-3.5 text-[#B59A68]" />
            <span>掲載情報の確認日：{QUALIFICATION_INFO_CONFIRMED_DATE}</span>
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pt-20 lg:px-8">
        {/* 1. 資格一覧 */}
        <section>
          <div className="text-center">
            <p className="font-display text-xs tracking-[0.32em] text-[#B59A68]">
              QUALIFICATIONS LIST
            </p>
            <h2 className="mt-3 font-retro-cute text-2xl sm:text-3xl font-medium tracking-wider text-[#49392D]">
              主な紅茶の資格・検定一覧
            </h2>
            <TeaLeafDivider className="mt-5" />
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#82796D]">
              国内で取得できる代表的な5つの紅茶資格・検定について、認定団体・費用・試験制度の違いを整理しています。
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {TEA_QUALIFICATIONS.map((qual) => (
              <article
                key={qual.id}
                className="flex flex-col border border-[#E8E0D4] bg-[#FFFDF9] p-7 rounded-[2px] transition-colors hover:border-[#B59A68]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-maru border border-[#B59A68]/70 px-2.5 py-0.5 text-[11px] tracking-wider text-[#49392D]">
                    {qual.qualificationType.split("（")[0]}
                  </span>
                  <span className="font-display text-xs tracking-wider text-[#82796D]">
                    難易度 {qual.difficultyLevel}/5
                  </span>
                </div>

                <h3 className="mt-4 font-retro-cute text-xl font-medium leading-snug text-[#49392D]">
                  {qual.nameJa}
                </h3>
                <p className="mt-1 font-display text-xs italic tracking-wider text-[#82796D]">
                  {qual.nameEn}
                </p>

                <div className="my-4 h-px w-12 bg-[#B59A68]/70" />

                <p className="text-sm leading-relaxed text-[#39332D]/90 line-clamp-4">
                  {qual.overview}
                </p>

                <dl className="mt-6 space-y-2.5 border-t border-[#E8E0D4] pt-4 text-xs">
                  <div>
                    <dt className="text-[#82796D]">認定・実施団体</dt>
                    <dd className="mt-0.5 font-medium text-[#39332D]">
                      {qual.certifyingBody}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#82796D]">費用の目安（{qual.confirmedDate}）</dt>
                    <dd className="mt-0.5 font-medium text-[#49392D]">
                      {qual.comparison.costTier}
                    </dd>
                  </div>
                </dl>

                <div className="mt-auto pt-6 flex items-center justify-between border-t border-[#E8E0D4]/70">
                  <Link
                    href={`/qualification/${qual.id}`}
                    className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#49392D] transition-colors hover:text-[#B59A68]"
                  >
                    <span>詳細・試験内容を見る</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={qual.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${qual.nameJa}の公式サイトを開く`}
                    className="inline-flex items-center gap-1 text-[11px] text-[#82796D] hover:text-[#49392D]"
                  >
                    <span>公式</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 2. 資格比較テーブル */}
        <section className="mt-24">
          <div className="text-center">
            <p className="font-display text-xs tracking-[0.32em] text-[#B59A68]">
              COMPARISON MATRIX
            </p>
            <h2 className="mt-3 font-retro-cute text-2xl sm:text-3xl font-medium tracking-wider text-[#49392D]">
              5大資格の特徴比較表
            </h2>
            <TeaLeafDivider className="mt-5" />
            <p className="mt-3 text-xs text-[#82796D]">
              ※ 費用・制度はすべて {QUALIFICATION_INFO_CONFIRMED_DATE} 時点の調査情報です。最新要項は各公式サイトをご確認ください。
            </p>
          </div>

          <div className="mt-10 overflow-x-auto border border-[#E8E0D4] bg-[#FFFDF9] rounded-[2px]">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4] bg-[#49392D] text-[#FFFDF9]">
                  <th className="px-5 py-4 font-medium tracking-wider">資格名称</th>
                  <th className="px-5 py-4 font-medium tracking-wider">認定・協力団体</th>
                  <th className="px-5 py-4 font-medium tracking-wider">対象レベル</th>
                  <th className="px-5 py-4 font-medium tracking-wider">学習・試験形式</th>
                  <th className="px-5 py-4 font-medium tracking-wider">取得費用目安</th>
                  <th className="px-5 py-4 font-medium tracking-wider">在宅完結</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E0D4]">
                {TEA_QUALIFICATIONS.map((qual) => (
                  <tr
                    key={qual.id}
                    className="transition-colors hover:bg-[#F8F5EF]/70"
                  >
                    <td className="px-5 py-4 font-medium text-[#49392D]">
                      <Link
                        href={`/qualification/${qual.id}`}
                        className="underline decoration-[#B59A68]/60 underline-offset-4 hover:text-[#B59A68]"
                      >
                        {qual.nameJa}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-[#39332D]">
                      {qual.comparison.authority}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#39332D]">
                      {qual.comparison.targetLevel}
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-[#39332D]">
                      {qual.comparison.examStyle}
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-[#49392D]">
                      {qual.comparison.costTier}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#39332D]">
                      {qual.comparison.homeStudyAvailable}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. 目的別おすすめ */}
        <section className="mt-24">
          <div className="text-center">
            <p className="font-display text-xs tracking-[0.32em] text-[#B59A68]">
              RECOMMENDATION BY PURPOSE
            </p>
            <h2 className="mt-3 font-retro-cute text-2xl sm:text-3xl font-medium tracking-wider text-[#49392D]">
              目的別おすすめ資格ガイド
            </h2>
            <TeaLeafDivider className="mt-5" />
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {QUALIFICATION_RECOMMENDATIONS.map((rec, index) => {
              const primary = qualificationById.get(rec.primaryQualificationId);
              const secondary = rec.secondaryQualificationId
                ? qualificationById.get(rec.secondaryQualificationId)
                : undefined;

              return (
                <div
                  key={rec.id}
                  className="border border-[#E8E0D4] bg-[#FFFDF9] p-7 rounded-[2px]"
                >
                  <div className="flex items-center gap-2 font-display text-xs tracking-[0.26em] text-[#B59A68]">
                    <Compass className="h-4 w-4" />
                    <span>GOAL 0{index + 1}</span>
                  </div>
                  <h3 className="mt-2 font-retro-cute text-xl font-medium text-[#49392D]">
                    {rec.goalTitle}
                  </h3>
                  <p className="mt-2 text-xs text-[#82796D]">
                    {rec.goalDescription}
                  </p>
                  <div className="my-4 h-px w-12 bg-[#B59A68]/60" />
                  <p className="text-sm leading-[1.85] text-[#39332D]/90">
                    {rec.reason}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {primary && (
                      <Link
                        href={`/qualification/${primary.id}`}
                        className="inline-flex items-center gap-1.5 border border-[#49392D] bg-[#49392D] px-4 py-2 text-xs tracking-wider text-[#FFFDF9] transition-colors hover:bg-[#39332D]"
                      >
                        <Award className="h-3.5 w-3.5 text-[#B59A68]" />
                        <span>第一候補：{primary.nameJa}</span>
                      </Link>
                    )}
                    {secondary && (
                      <Link
                        href={`/qualification/${secondary.id}`}
                        className="inline-flex items-center gap-1.5 border border-[#B59A68] bg-[#F8F5EF] px-4 py-2 text-xs tracking-wider text-[#49392D] transition-colors hover:bg-[#FFFDF9]"
                      >
                        <span>併せて検討：{secondary.nameJa}</span>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. 取得までのロードマップ */}
        <section className="mt-24 border border-[#E8E0D4] bg-[#FFFDF9] p-7 sm:p-12 rounded-[2px]">
          <div className="text-center">
            <p className="font-display text-xs tracking-[0.32em] text-[#B59A68]">
              LEARNING ROADMAP
            </p>
            <h2 className="mt-3 font-retro-cute text-2xl sm:text-3xl font-medium tracking-wider text-[#49392D]">
              初心者から資格取得までのロードマップ
            </h2>
            <TeaLeafDivider className="mt-5" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {QUALIFICATION_ROADMAP.map((stage) => (
              <div
                key={stage.step}
                className="relative flex flex-col border border-[#E8E0D4] bg-[#F8F5EF]/70 p-6 rounded-[2px]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-semibold tracking-[0.26em] text-[#B59A68]">
                    {stage.step}
                  </span>
                  <span className="font-display text-[11px] tracking-[0.22em] text-[#82796D]">
                    {stage.phaseEn}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-medium leading-snug text-[#49392D]">
                  {stage.title}
                </h3>
                <div className="my-4 h-px w-10 bg-[#B59A68]/60" />
                <p className="text-xs leading-[1.85] text-[#39332D]/90">
                  {stage.description}
                </p>

                <div className="mt-auto pt-5">
                  <div className="border-t border-[#E8E0D4] pt-4">
                    <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[#49392D]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B59A68]" />
                      <span>{stage.suggestedAction}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. 制度の違いと正確性に関する注記 */}
        <section className="mt-12 border border-[#E8E0D4] bg-[#FFFDF9] p-6 sm:p-8 rounded-[2px]">
          <h2 className="text-base font-medium text-[#49392D]">
            資格の種類・認定制度の違いと情報確認日について
          </h2>
          <p className="mt-3 text-xs sm:text-sm leading-[1.9] text-[#39332D]/85">
            日本における紅茶関連資格には、国家資格は存在せず、すべて「業界団体による認定資格（日本紅茶協会等）」または「民間資格・検定試験（紅茶検定、JADP、JAFA等）」に分類されます。
            また「ティーアドバイザー」や「ティーアナリスト」のように複数の異なる団体が同系名称の資格を認定しているケースもあるため、受講・受験にあたっては認定団体の名称、取得費用、スケジュールを必ず各公式サイトの最新要項にてご確認ください。
            当ページ記載の受験料・試験制度・費用目安は <strong className="font-medium text-[#49392D]">{QUALIFICATION_INFO_CONFIRMED_DATE}</strong> 時点の確認情報であり、未確認事項については推測による記載を行っていません。
          </p>
        </section>
      </div>
    </div>
  );
}
