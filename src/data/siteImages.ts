import type { TeaCategory } from "@/types/tea";

/**
 * サイト全体で使用する画像パスの一元管理ファイルです。
 * 後からご自身で撮影した写真・ご用意された画像に差し替える際は、
 * 該当パスを変更するか、public/images/ 配下の同名ファイルを上書きしてください。
 * 画像ファイルが存在しない場合でも、UIコンポーネント側で自動的にフォールバック表示を行います。
 */
export const SITE_IMAGES = {
  heroMain: "/images/hero-salon.jpg",
  introduction: "/images/intro-leaves.jpg",
  encyclopediaBanner: "/images/tea-default.jpg",
  originBanner: "/images/origin-estates.jpg",
  guideBanner: "/images/guide-brewing.jpg",
  qualificationHero: "/images/qualification-study.jpg",
  aboutHero: "/images/intro-leaves.jpg",
  teaFallback: "/images/tea-default.jpg",
} as const;

export const CATEGORY_FALLBACK_IMAGES: Record<TeaCategory, string> = {
  インドの紅茶: "/images/categories/india.jpg",
  スリランカの紅茶: "/images/categories/srilanka.jpg",
  中国の紅茶: "/images/categories/china.jpg",
  日本の紅茶: "/images/categories/japan.jpg",
  ネパールの紅茶: "/images/categories/nepal.jpg",
  ケニアの紅茶: "/images/categories/kenya.jpg",
  その他の国の紅茶: "/images/categories/other-countries.jpg",
  フレーバーティー: "/images/categories/flavored.jpg",
  ブレンドティー: "/images/categories/blend.jpg",
  その他の紅茶: "/images/categories/other-teas.jpg",
};

/**
 * 紅茶個別の画像パス生成ヘルパー。
 * public/images/teas/<id>.jpg に画像を配置すると個別画像が表示され、
 * ファイルが存在しない場合はカテゴリ別またはデフォルト画像に安全にフォールバックします。
 */
export function getTeaImagePath(id: string): string {
  return `/images/teas/${id}.jpg`;
}
