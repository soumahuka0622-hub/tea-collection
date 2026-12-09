"use client";

import React from "react";
import { Heart } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";

interface FavoriteButtonProps {
  teaId: string;
  teaName: string;
  variant?: "icon" | "pill";
  className?: string;
}

export function FavoriteButton({
  teaId,
  teaName,
  variant = "icon",
  className = "",
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, hydrated } = useFavorites();
  const active = hydrated && isFavorite(teaId);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(teaId);
  };

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={active}
        aria-label={active ? `${teaName}をお気に入りから削除` : `${teaName}をお気に入りに登録`}
        className={`inline-flex items-center gap-2 border px-5 py-2.5 text-sm tracking-wider transition-colors ${
          active
            ? "border-[#49392D] bg-[#49392D] text-[#FFFDF9]"
            : "border-[#B59A68] bg-[#FFFDF9] text-[#49392D] hover:bg-[#F8F5EF]"
        } ${className}`}
      >
        <Heart
          className={`h-4 w-4 transition-colors ${
            active ? "fill-[#B59A68] text-[#B59A68]" : "text-[#B59A68]"
          }`}
        />
        <span>{active ? "お気に入り登録済み" : "お気に入りに登録"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `${teaName}をお気に入りから削除` : `${teaName}をお気に入りに登録`}
      title={active ? "お気に入り解除" : "お気に入り登録"}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-[2px] border transition-colors ${
        active
          ? "border-[#B59A68] bg-[#49392D] text-[#B59A68]"
          : "border-[#E8E0D4] bg-[#FFFDF9]/90 text-[#82796D] hover:border-[#B59A68] hover:text-[#49392D]"
      } ${className}`}
    >
      <Heart className={`h-4 w-4 ${active ? "fill-[#B59A68]" : ""}`} />
    </button>
  );
}
