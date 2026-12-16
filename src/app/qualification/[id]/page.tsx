import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, BookOpen, Briefcase, CheckCircle2, Clock, ExternalLink, Info } from "lucide-react";
import { TEA_QUALIFICATIONS } from "@/data/qualifications";
import { TeaLeafDivider } from "@/components/TeaBrandIcons";

export async function generateStaticParams() {
  return TEA_QUALIFICATIONS.map((qual) => ({ id: qual.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const qual = TEA_QUALIFICATIONS.find((item) => item.id === id);
  if (!qual) return { title: "資格が見つかりません" };
  return {
    title: `${qual.nameJa}（紅茶資格詳細）`,
    description: `${qual.nameJa}の認定団体、受験資格、学習・試験内容、費用（${qual.confirmedDate}）、取得までの流れ、公式サイトリンクを解説。`,
  };
}

async function QualificationDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const qual = TEA_QUALIFICATIONS.find((item) => item.id === id);

  if (!qual) {
    notFound();
  }

  const otherQualifications = TEA_QUALIFICATIONS.filter((item) => item.id !== qual.id);

  return (
    <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="パンくずリスト" className="mb-8 flex flex-wrap items-center gap-2 text-xs tracking-wider text-[#82796D]">
          <Link href="/" className="hover:text-[#49392D]">
            HOME
          </Link>
          <span>/</span>
          <Link href="/qualification" className="hover:text-[#49392D]">
            TEA QUALIFICATION
          </Link>
          <span>/</span>
          <span className="text-[#49392D]">{qual.nameJa}</span>
        </nav>

        {/* Header Card */}
        <div className="border border-[#E8E0D4] bg-[#FFFDF9] p-7 sm:p-11 rounded-[2px]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-maru border border-[#B59A68] px-3 py-1 text-xs tracking-wider text-[#49392D]">
              {qual.qualificationType}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#82796D]">
              <Info className="h-3.5 w-3.5 text-[#B59A68]" />
              <span>情報確認日：{qual.confirmedDate}</span>
            </span>
          </div>

          <h1 className="mt-5 font-retro-cute text-3xl sm:text-4xl font-medium text-[#49392D]">
            {qual.nameJa}
          </h1>
          <p className="mt-2 font-display text-base sm:text-lg italic tracking-wider text-[#82796D]">
            {qual.nameEn}
          </p>

          <div className="my-6 h-px w-16 bg-[#B59A68]" />

          <div>
            <h2 className="font-display text-xs tracking-[0.24em] text-[#B59A68]">
              OVERVIEW — 資格の概要
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-[1.95] text-[#39332D]">
              {qual.overview}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={qual.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#49392D] bg-[#49392D] px-6 py-3 text-xs tracking-[0.18em] text-[#FFFDF9] transition-colors hover:bg-[#39332D]"
            >
              <span>{qual.officialSiteName}へ</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#B59A68]" />
            </a>
            <Link
              href="/qualification"
              className="inline-flex items-center gap-2 border border-[#E8E0D4] px-5 py-3 text-xs tracking-wider text-[#82796D] transition-colors hover:border-[#B59A68] hover:text-[#49392D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>資格一覧・比較表へ戻る</span>
            </Link>
          </div>
        </div>

        {/* Key Facts Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="border border-[#E8E0D4] bg-[#FFFDF9] p-7 rounded-[2px]">
            <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-[#49392D]">
              <Award className="h-4 w-4 text-[#B59A68]" />
              <span>認定団体・資格取得の目的</span>
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="border-b border-[#E8E0D4] pb-3.5">
                <dt className="text-xs tracking-wider text-[#82796D]">認定団体</dt>
                <dd className="mt-1 leading-relaxed text-[#39332D]">
                  {qual.certifyingBody}
                </dd>
              </div>
              <div className="border-b border-[#E8E0D4] pb-3.5">
                <dt className="text-xs tracking-wider text-[#82796D]">資格取得の目的</dt>
                <dd className="mt-1 leading-relaxed text-[#39332D]">
                  {qual.purpose}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-[#82796D]">受験資格</dt>
                <dd className="mt-1 leading-relaxed text-[#39332D]">
                  {qual.eligibility}
                </dd>
              </div>
            </dl>
          </div>

          <div className="border border-[#E8E0D4] bg-[#FFFDF9] p-7 rounded-[2px]">
            <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-[#49392D]">
              <Clock className="h-4 w-4 text-[#B59A68]" />
              <span>費用・難易度・学習期間</span>
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="border-b border-[#E8E0D4] pb-3.5">
                <dt className="text-xs tracking-wider text-[#82796D]">
                  取得費用（{qual.confirmedDate}）
                </dt>
                <dd className="mt-1 font-medium leading-relaxed text-[#49392D]">
                  {qual.fee}
                </dd>
                {qual.feeNote && (
                  <p className="mt-1.5 text-xs leading-relaxed text-[#82796D]">
                    ※ {qual.feeNote}
                  </p>
                )}
              </div>
              <div className="border-b border-[#E8E0D4] pb-3.5">
                <dt className="text-xs tracking-wider text-[#82796D]">難易度の目安</dt>
                <dd className="mt-1 leading-relaxed text-[#39332D]">
                  {qual.difficulty}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-[#82796D]">標準的な学習期間</dt>
                <dd className="mt-1 leading-relaxed text-[#39332D]">
                  {qual.studyPeriod}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Curriculum & Exam Format */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="border border-[#E8E0D4] bg-[#FFFDF9] p-7 rounded-[2px]">
            <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-[#49392D]">
              <BookOpen className="h-4 w-4 text-[#B59A68]" />
              <span>学習内容</span>
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#39332D]">
              {qual.curriculum.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B59A68]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#E8E0D4] bg-[#FFFDF9] p-7 rounded-[2px]">
            <h2 className="text-sm font-semibold tracking-wider text-[#49392D]">
              試験内容・認定方式
            </h2>
            <p className="mt-4 text-sm leading-[1.9] text-[#39332D]">
              {qual.examFormat}
            </p>

            <h3 className="mt-7 flex items-center gap-2 text-sm font-semibold tracking-wider text-[#49392D]">
              <Briefcase className="h-4 w-4 text-[#B59A68]" />
              <span>資格取得後の活動・仕事</span>
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-[#39332D]">
              {qual.careerAndActivities.map((act) => (
                <li key={act} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B59A68]" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Process Steps */}
        <section className="mt-8 border border-[#E8E0D4] bg-[#FFFDF9] p-7 sm:p-9 rounded-[2px]">
          <p className="font-display text-xs tracking-[0.26em] text-[#B59A68]">
            CERTIFICATION PROCESS
          </p>
          <h2 className="mt-2 text-xl font-medium text-[#49392D]">
            資格取得までの流れ
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {qual.processSteps.map((stepText, idx) => (
              <li
                key={stepText}
                className="border border-[#E8E0D4] bg-[#F8F5EF]/70 p-5 rounded-[2px]"
              >
                <span className="font-display text-xs tracking-[0.22em] text-[#B59A68]">
                  STEP 0{idx + 1}
                </span>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#39332D]">
                  {stepText}
                </p>
              </li>
            ))}
          </ol>

          {qual.distinctionNote && (
            <div className="mt-7 border-l-2 border-[#B59A68] bg-[#F8F5EF] p-4 text-xs sm:text-sm leading-relaxed text-[#39332D]/90">
              <strong className="font-medium text-[#49392D]">制度・名称に関する補足：</strong>
              {qual.distinctionNote}
            </div>
          )}
        </section>

        {/* Other Qualifications */}
        <section className="mt-16">
          <div className="text-center">
            <TeaLeafDivider />
            <h2 className="mt-6 text-xl font-medium text-[#49392D]">
              その他の紅茶資格を比較する
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {otherQualifications.map((other) => (
              <Link
                key={other.id}
                href={`/qualification/${other.id}`}
                className="flex items-center justify-between border border-[#E8E0D4] bg-[#FFFDF9] p-5 transition-colors hover:border-[#B59A68]"
              >
                <div>
                  <p className="font-medium text-[#49392D]">{other.nameJa}</p>
                  <p className="mt-1 text-xs text-[#82796D]">
                    {other.comparison.authority}
                  </p>
                </div>
                <span className="text-xs tracking-wider text-[#B59A68]">詳細 →</span>
              </Link>
            ))}
          </div>
        </section>
    </div>
  );
}

export default function QualificationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="bg-[#F8F5EF] pt-28 pb-24">
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="border border-[#E8E0D4] bg-[#FFFDF9] px-6 py-20 text-center text-sm text-[#82796D] rounded-[2px]">
              資格ガイドを読み込んでいます...
            </div>
          </div>
        }
      >
        <QualificationDetailContent params={params} />
      </Suspense>
    </div>
  );
}
