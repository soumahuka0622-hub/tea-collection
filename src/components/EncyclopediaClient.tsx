"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { TEA_CATEGORIES, type Tea, type TeaCategory } from "@/types/tea";
import { TeaCard } from "@/components/TeaCard";

interface EncyclopediaClientProps {
  teas: Tea[];
  imageMap: Record<string, string>;
  initialQuery?: string;
  initialCategory?: string;
  initialCountry?: string;
}

const ITEMS_PER_PAGE = 24;

export function EncyclopediaClient({
  teas,
  imageMap,
  initialQuery = "",
  initialCategory = "すべて",
  initialCountry = "すべて",
}: EncyclopediaClientProps) {
  const validInitialCategory =
    initialCategory === "すべて" ||
    (TEA_CATEGORIES as readonly string[]).includes(initialCategory)
      ? initialCategory
      : "すべて";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(validInitialCategory);
  const [selectedCountry, setSelectedCountry] = useState<string>(initialCountry || "すべて");
  const [selectedStyle, setSelectedStyle] = useState<string>("すべて");
  const [currentPage, setCurrentPage] = useState(1);

  const countries = useMemo(() => {
    const set = new Set(teas.map((t) => t.country));
    return ["すべて", ...Array.from(set)];
  }, [teas]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { すべて: teas.length };
    for (const cat of TEA_CATEGORIES) counts[cat] = 0;
    for (const tea of teas) {
      counts[tea.category] = (counts[tea.category] ?? 0) + 1;
    }
    return counts;
  }, [teas]);

  const filteredTeas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return teas.filter((tea) => {
      if (selectedCategory !== "すべて" && tea.category !== selectedCategory) {
        return false;
      }
      if (selectedCountry !== "すべて") {
        if (selectedCountry === "その他") {
          const major = ["インド", "スリランカ", "中国", "日本", "ネパール", "ケニア", "台湾", "インドネシア", "バングラデシュ", "トルコ"];
          if (major.some((m) => tea.country.includes(m))) return false;
        } else if (!tea.country.includes(selectedCountry)) {
          return false;
        }
      }
      if (selectedStyle !== "すべて" && !tea.recommendedStyle.includes(selectedStyle)) {
        return false;
      }
      if (!q) return true;

      const searchable = [
        tea.nameJa,
        tea.nameEn,
        tea.country,
        tea.region,
        tea.taste,
        tea.aroma,
        tea.category,
        tea.classification,
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(q);
    });
  }, [teas, query, selectedCategory, selectedCountry, selectedStyle]);

  const totalPages = Math.max(1, Math.ceil(filteredTeas.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedTeas = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredTeas.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredTeas, safePage]);

  const handleReset = () => {
    setQuery("");
    setSelectedCategory("すべて");
    setSelectedCountry("すべて");
    setSelectedStyle("すべて");
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 260, behavior: "smooth" });
  };

  return (
    <div>
      {/* Search & Filter Panel */}
      <div className="border border-[#E8E0D4] bg-[#FFFDF9] p-6 sm:p-8 rounded-[2px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#82796D]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="紅茶を検索"
              placeholder="紅茶名・原産国・産地・味わい・香り・種類でリアルタイム検索（例：ダージリン、マスカット、ミルクティー、CTC）"
              className="w-full border border-[#E8E0D4] bg-[#F8F5EF] py-3.5 pl-11 pr-10 text-sm text-[#39332D] placeholder:text-[#82796D] focus:border-[#B59A68] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCurrentPage(1);
                }}
                aria-label="検索語をクリア"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#82796D] hover:text-[#49392D]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-[#82796D]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#B59A68]" />
              <span>絞り込み:</span>
            </div>

            <select
              aria-label="原産国で絞り込み"
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-[#E8E0D4] bg-[#F8F5EF] px-3.5 py-2.5 text-xs text-[#39332D] focus:border-[#B59A68] focus:outline-none"
            >
              <option value="すべて">原産国：すべて</option>
              {countries
                .filter((c) => c !== "すべて")
                .map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              <option value="その他">その他（アフリカ・東南アジア・欧州等）</option>
            </select>

            <select
              aria-label="おすすめの飲み方で絞り込み"
              value={selectedStyle}
              onChange={(e) => {
                setSelectedStyle(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-[#E8E0D4] bg-[#F8F5EF] px-3.5 py-2.5 text-xs text-[#39332D] focus:border-[#B59A68] focus:outline-none"
            >
              <option value="すべて">飲み方：すべて</option>
              <option value="ストレート">ストレートティー向け</option>
              <option value="ミルク">ミルクティー向け</option>
              <option value="アイス">アイスティー向け</option>
            </select>

            {(query ||
              selectedCategory !== "すべて" ||
              selectedCountry !== "すべて" ||
              selectedStyle !== "すべて") && (
              <button
                type="button"
                onClick={handleReset}
                className="border border-[#E8E0D4] px-3.5 py-2.5 text-xs text-[#82796D] transition-colors hover:border-[#B59A68] hover:text-[#49392D]"
              >
                条件をリセット
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 border-t border-[#E8E0D4] pt-5">
          <p className="mb-3 font-display text-[11px] tracking-[0.22em] text-[#82796D]">
            CATEGORY FILTER
          </p>
          <div className="flex flex-wrap gap-2">
            {(["すべて", ...TEA_CATEGORIES] as readonly (TeaCategory | "すべて")[]).map(
              (category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setCurrentPage(1);
                    }}
                    className={`font-maru border px-3.5 py-2 text-xs tracking-wider transition-colors rounded-[2px] ${
                      active
                        ? "border-[#49392D] bg-[#49392D] text-[#FFFDF9]"
                        : "border-[#E8E0D4] bg-[#F8F5EF] text-[#39332D] hover:border-[#B59A68]"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`ml-1.5 text-[10px] ${
                        active ? "text-[#B59A68]" : "text-[#82796D]"
                      }`}
                    >
                      ({categoryCounts[category] ?? 0})
                    </span>
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <p className="text-sm text-[#39332D]">
          収録銘柄 <span className="font-semibold">{teas.length}</span> 種類中{" "}
          <span className="font-semibold text-[#49392D]">{filteredTeas.length}</span> 件を表示
          {totalPages > 1 && (
            <span className="ml-2 text-xs text-[#82796D]">
              （ページ {safePage} / {totalPages}）
            </span>
          )}
        </p>
        <p className="text-xs text-[#82796D]">
          ※ 単一産地銘茶・季節フラッシュ・単一茶園・品種茶・ブレンドを区別して収録しています
        </p>
      </div>

      {/* Grid */}
      {paginatedTeas.length > 0 ? (
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedTeas.map((tea) => (
            <TeaCard key={tea.id} tea={tea} resolvedImage={imageMap[tea.id]} />
          ))}
        </div>
      ) : (
        <div className="mt-10 border border-[#E8E0D4] bg-[#FFFDF9] px-6 py-20 text-center">
          <p className="font-display text-sm tracking-[0.24em] text-[#B59A68]">
            NO RESULTS FOUND
          </p>
          <p className="mt-3 text-base text-[#49392D]">
            該当する紅茶が見つかりませんでした。
          </p>
          <p className="mt-2 text-xs text-[#82796D]">
            検索キーワードやカテゴリー条件を変更してお試しください。
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 border border-[#49392D] px-6 py-2.5 text-xs tracking-[0.2em] text-[#49392D] transition-colors hover:bg-[#49392D] hover:text-[#FFFDF9]"
          >
            すべての紅茶を表示
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="ページネーション"
          className="mt-14 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => handlePageChange(safePage - 1)}
            className="border border-[#E8E0D4] bg-[#FFFDF9] px-4 py-2 text-xs tracking-wider text-[#49392D] disabled:opacity-40 hover:border-[#B59A68]"
          >
            前へ
          </button>
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              aria-current={page === safePage ? "page" : undefined}
              className={`min-w-9 border px-3 py-2 text-xs transition-colors ${
                page === safePage
                  ? "border-[#49392D] bg-[#49392D] text-[#FFFDF9]"
                  : "border-[#E8E0D4] bg-[#FFFDF9] text-[#39332D] hover:border-[#B59A68]"
              }`}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => handlePageChange(safePage + 1)}
            className="border border-[#E8E0D4] bg-[#FFFDF9] px-4 py-2 text-xs tracking-wider text-[#49392D] disabled:opacity-40 hover:border-[#B59A68]"
          >
            次へ
          </button>
        </nav>
      )}
    </div>
  );
}
