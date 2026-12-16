"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, X } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { TeaCrestIcon } from "@/components/TeaBrandIcons";
import { ALL_TEAS } from "@/data/teas";

const NAV_LINKS = [
  { href: "/", label: "HOME", labelJa: "トップ" },
  { href: "/encyclopedia", label: "TEA ENCYCLOPEDIA", labelJa: "紅茶図鑑" },
  { href: "/origin", label: "TEA ORIGIN", labelJa: "世界の産地" },
  { href: "/guide", label: "TEA GUIDE", labelJa: "知識・淹れ方" },
  { href: "/qualification", label: "TEA QUALIFICATION", labelJa: "紅茶資格" },
  { href: "/about", label: "ABOUT", labelJa: "図鑑について" },
];

const QUICK_SEARCH_KEYWORDS = [
  "ダージリン",
  "アッサム",
  "ウバ",
  "キームン",
  "和紅茶",
  "アールグレイ",
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { favorites, hydrated } = useFavorites();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [searchOpenPath, setSearchOpenPath] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const mobileOpen = mobileOpenPath === pathname;
  const searchOpen = searchOpenPath === pathname;
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpenPath(null);
        setMobileOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const quickResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_TEAS.filter(
      (tea) =>
        tea.nameJa.toLowerCase().includes(q) ||
        tea.nameEn.toLowerCase().includes(q) ||
        tea.country.toLowerCase().includes(q) ||
        tea.region.toLowerCase().includes(q) ||
        tea.aroma.toLowerCase().includes(q) ||
        tea.taste.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpenPath(null);
    router.push(
      trimmed
        ? `/encyclopedia?q=${encodeURIComponent(trimmed)}`
        : "/encyclopedia"
    );
  };

  const transparentOverHero = isHome && !scrolled && !mobileOpen && !searchOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          transparentOverHero
            ? "border-b border-white/15 bg-gradient-to-b from-[#1e1712]/70 to-transparent text-[#FFFDF9]"
            : "border-b border-[#E8E0D4] bg-[#FFFDF9]/95 text-[#39332D] backdrop-blur-md shadow-[0_2px_16px_rgba(73,57,45,0.04)]"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 sm:gap-3 group"
            aria-label="TEA COLLECTION ホームへ"
          >
            <TeaCrestIcon
              className={`h-7 w-7 sm:h-8 sm:w-8 shrink-0 transition-colors ${
                transparentOverHero
                  ? "text-[#B59A68]"
                  : "text-[#49392D] group-hover:text-[#B59A68]"
              }`}
            />
            <div className="flex min-w-0 flex-col leading-none">
              <span className="font-display text-sm sm:text-xl font-semibold tracking-[0.14em] sm:tracking-[0.22em] whitespace-nowrap">
                TEA COLLECTION
              </span>
              <span
                className={`mt-1 font-display text-[8px] sm:text-[9px] tracking-[0.18em] sm:tracking-[0.28em] whitespace-nowrap ${
                  transparentOverHero ? "text-[#E8E0D4]" : "text-[#82796D]"
                }`}
              >
                THE WORLD OF FINE TEA
              </span>
            </div>
          </Link>

          <nav
            aria-label="メインナビゲーション"
            className="hidden xl:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 font-display text-xs tracking-[0.18em] transition-colors ${
                    isActive
                      ? transparentOverHero
                        ? "text-[#B59A68]"
                        : "text-[#49392D] font-semibold"
                      : transparentOverHero
                      ? "text-[#F8F5EF]/90 hover:text-[#B59A68]"
                      : "text-[#82796D] hover:text-[#49392D]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#B59A68]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpenPath(null);
                setSearchOpenPath(searchOpen ? null : pathname);
              }}
              aria-label="紅茶を検索する"
              aria-expanded={searchOpen}
              className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[2px] border transition-colors ${
                transparentOverHero
                  ? "border-white/25 text-[#FFFDF9] hover:border-[#B59A68] hover:text-[#B59A68]"
                  : "border-[#E8E0D4] text-[#49392D] hover:border-[#B59A68] hover:text-[#B59A68]"
              }`}
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>

            <Link
              href="/favorites"
              aria-label={`お気に入り一覧（${hydrated ? favorites.length : 0}件）`}
              className={`relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[2px] border transition-colors ${
                transparentOverHero
                  ? "border-white/25 text-[#FFFDF9] hover:border-[#B59A68] hover:text-[#B59A68]"
                  : "border-[#E8E0D4] text-[#49392D] hover:border-[#B59A68] hover:text-[#B59A68]"
              }`}
            >
              <Heart
                className={`h-4 w-4 ${
                  hydrated && favorites.length > 0 ? "fill-[#B59A68] text-[#B59A68]" : ""
                }`}
              />
              {hydrated && favorites.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B59A68] px-1 text-[10px] font-medium text-[#FFFDF9]">
                  {favorites.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => {
                setSearchOpenPath(null);
                setMobileOpenPath(mobileOpen ? null : pathname);
              }}
              aria-label={mobileOpen ? "メニューを閉じる" : "メニューを開く"}
              aria-expanded={mobileOpen}
              className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[2px] border xl:hidden transition-colors ${
                transparentOverHero
                  ? "border-white/25 text-[#FFFDF9] hover:border-[#B59A68]"
                  : "border-[#E8E0D4] text-[#49392D] hover:border-[#B59A68]"
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Quick Search Bar Dropdown */}
        {searchOpen && (
          <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#E8E0D4] bg-[#FFFDF9] text-[#39332D] shadow-lg">
            <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
              <form onSubmit={handleSearchSubmit} className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="紅茶名、原産国、産地、香り・味わいで検索（例：ダージリン、和紅茶）"
                  className="flex-1 border border-[#E8E0D4] bg-[#F8F5EF] px-4 py-3 text-sm text-[#39332D] placeholder:text-[#82796D] focus:border-[#B59A68] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 whitespace-nowrap bg-[#49392D] px-6 py-3 text-xs tracking-[0.18em] text-[#FFFDF9] transition-colors hover:bg-[#39332D]"
                >
                  図鑑で検索
                </button>
              </form>

              {!searchQuery.trim() && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E8E0D4]/70 pt-4">
                  <span className="font-display text-[11px] tracking-[0.18em] text-[#82796D]">
                    POPULAR:
                  </span>
                  {QUICK_SEARCH_KEYWORDS.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setSearchQuery(kw)}
                      className="font-maru border border-[#E8E0D4] bg-[#F8F5EF] px-3 py-1 text-xs text-[#49392D] transition-colors hover:border-[#B59A68] hover:bg-[#FFFDF9]"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              )}

              {searchQuery.trim() && quickResults.length === 0 && (
                <div className="mt-4 border-t border-[#E8E0D4] pt-4 text-xs text-[#82796D]">
                  「{searchQuery.trim()}」に一致する茶葉が見つかりませんでした。条件を変えてお試しください。
                </div>
              )}

              {quickResults.length > 0 && (
                <div className="mt-4 border-t border-[#E8E0D4] pt-4">
                  <p className="mb-2 text-[11px] tracking-[0.16em] text-[#82796D]">
                    QUICK MATCHES
                  </p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {quickResults.map((tea) => (
                      <li key={tea.id}>
                        <Link
                          href={`/encyclopedia/${tea.id}`}
                          onClick={() => setSearchOpenPath(null)}
                          className="flex items-center justify-between gap-3 border border-[#E8E0D4] bg-[#F8F5EF]/60 px-3.5 py-2.5 text-sm transition-colors hover:border-[#B59A68] hover:bg-[#FFFDF9]"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-medium text-[#39332D]">{tea.nameJa}</div>
                            <div className="truncate font-display text-xs italic text-[#82796D]">
                              {tea.nameEn}
                            </div>
                          </div>
                          <span className="shrink-0 text-[11px] tracking-wider text-[#B59A68]">
                            {tea.country}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#E8E0D4] bg-[#FFFDF9] text-[#39332D] xl:hidden">
            <nav
              aria-label="モバイルナビゲーション"
              className="mx-auto flex max-w-7xl flex-col px-6 py-6"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpenPath(null)}
                    className={`flex items-center justify-between border-b border-[#E8E0D4]/70 py-3.5 ${
                      isActive ? "text-[#B59A68] font-semibold" : "text-[#49392D]"
                    }`}
                  >
                    <span className="font-display text-sm tracking-[0.2em]">
                      {link.label}
                    </span>
                    <span className="font-maru text-xs tracking-wider text-[#82796D]">
                      {link.labelJa}
                    </span>
                  </Link>
                );
              })}
              <Link
                href="/favorites"
                onClick={() => setMobileOpenPath(null)}
                className="mt-4 inline-flex items-center gap-2 py-2 text-sm text-[#49392D]"
              >
                <Heart className="h-4 w-4 text-[#B59A68]" />
                <span>お気に入り一覧（{hydrated ? favorites.length : 0}件）</span>
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
