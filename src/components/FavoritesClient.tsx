"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart, Trash2 } from "lucide-react";
import type { Tea } from "@/types/tea";
import { useFavorites } from "@/context/FavoritesContext";
import { TeaCard } from "@/components/TeaCard";

interface FavoritesClientProps {
  allTeas: Tea[];
  imageMap: Record<string, string>;
}

export function FavoritesClient({ allTeas, imageMap }: FavoritesClientProps) {
  const { favorites, hydrated, clearFavorites } = useFavorites();

  if (!hydrated) {
    return (
      <div className="border border-[#E8E0D4] bg-[#FFFDF9] px-6 py-20 text-center text-sm text-[#82796D]">
        お気に入りリストを読み込んでいます...
      </div>
    );
  }

  const favoriteTeas = allTeas.filter((tea) => favorites.includes(tea.id));

  if (favoriteTeas.length === 0) {
    return (
      <div className="border border-[#E8E0D4] bg-[#FFFDF9] px-6 py-20 text-center rounded-[2px]">
        <Heart className="mx-auto h-10 w-10 text-[#B59A68]/70" />
        <p className="mt-4 font-display text-xs tracking-[0.28em] text-[#B59A68]">
          NO FAVORITES YET
        </p>
        <h2 className="mt-2 text-xl font-medium text-[#49392D]">
          お気に入りに登録された紅茶はまだありません
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#82796D]">
          紅茶図鑑や詳細ページのハートアイコンをクリックすると、お気に入りの茶葉をここに保存できます。
        </p>
        <Link
          href="/encyclopedia"
          className="mt-8 inline-flex items-center gap-2 border border-[#49392D] bg-[#49392D] px-7 py-3.5 text-xs tracking-[0.2em] text-[#FFFDF9] transition-colors hover:bg-[#39332D]"
        >
          <span>紅茶図鑑を見る</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E8E0D4] pb-5 sm:flex-row sm:items-center">
        <p className="text-sm text-[#39332D]">
          登録中のお気に入り：<span className="font-semibold text-[#49392D]">{favoriteTeas.length}</span> 件
          <span className="ml-2 text-xs text-[#82796D]">
            （お使いのブラウザに自動保存されます）
          </span>
        </p>

        <button
          type="button"
          onClick={() => {
            if (window.confirm("お気に入り一覧をすべて解除しますか？")) {
              clearFavorites();
            }
          }}
          className="inline-flex items-center gap-1.5 self-start border border-[#E8E0D4] bg-[#FFFDF9] px-4 py-2 text-xs text-[#82796D] transition-colors hover:border-[#B59A68] hover:text-[#49392D]"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>すべて解除</span>
        </button>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {favoriteTeas.map((tea) => (
          <TeaCard key={tea.id} tea={tea} resolvedImage={imageMap[tea.id]} />
        ))}
      </div>
    </div>
  );
}
