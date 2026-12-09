import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TeaCrestIcon } from "@/components/TeaBrandIcons";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#F8F5EF] px-6 pt-20">
      <div className="max-w-lg border border-[#E8E0D4] bg-[#FFFDF9] p-10 text-center rounded-[2px]">
        <TeaCrestIcon className="mx-auto h-10 w-10 text-[#B59A68]" />
        <p className="mt-4 font-display text-xs tracking-[0.3em] text-[#B59A68]">
          404 — PAGE NOT FOUND
        </p>
        <h1 className="mt-3 text-2xl font-medium text-[#49392D]">
          お探しのページが見つかりませんでした
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#82796D]">
          URLが変更されたか、指定された紅茶・ページが存在しない可能性があります。
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-[#49392D] bg-[#49392D] px-6 py-3 text-xs tracking-[0.18em] text-[#FFFDF9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>TOPページへ戻る</span>
          </Link>
          <Link
            href="/encyclopedia"
            className="inline-flex items-center border border-[#B59A68] px-6 py-3 text-xs tracking-[0.18em] text-[#49392D]"
          >
            紅茶図鑑を見る
          </Link>
        </div>
      </div>
    </div>
  );
}
