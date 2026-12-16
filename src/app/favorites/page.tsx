import React from "react";
import type { Metadata } from "next";
import { ALL_TEAS } from "@/data/teas";
import { resolveTeaImageMap } from "@/lib/teaImagesServer";
import { FavoritesClient } from "@/components/FavoritesClient";
import { TeaLeafDivider } from "@/components/TeaBrandIcons";

export const metadata: Metadata = {
  title: "FAVORITES（お気に入り紅茶一覧）",
  description: "お気に入りに登録した紅茶の一覧ページ。気になった銘柄を比較・再閲覧できます。",
};

export default function FavoritesPage() {
  const imageMap = resolveTeaImageMap(ALL_TEAS);

  return (
    <div className="bg-[#F8F5EF] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="font-script text-lg text-[#B59A68]">
            Your Personal Collection
          </p>
          <p className="font-display text-xs tracking-[0.34em] text-[#B59A68]">
            FAVORITE COLLECTION
          </p>
          <h1 className="mt-3 font-retro-cute text-3xl sm:text-4xl font-medium tracking-wider text-[#49392D]">
            お気に入りの紅茶
          </h1>
          <TeaLeafDivider className="mt-5" />
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#82796D]">
            気になった銘茶や次に試したい茶葉の個人コレクションです。
          </p>
        </div>

        <div className="mt-12">
          <FavoritesClient allTeas={ALL_TEAS} imageMap={imageMap} />
        </div>
      </div>
    </div>
  );
}
