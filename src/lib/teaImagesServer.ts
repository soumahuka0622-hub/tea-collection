import fs from "node:fs";
import path from "node:path";
import type { Tea } from "@/types/tea";
import { CATEGORY_FALLBACK_IMAGES, SITE_IMAGES } from "@/data/siteImages";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

/**
 * サーバー側で public/images/teas/ 内の実在ファイルを確認し、
 * 存在する紅茶IDについては個別画像を、未配置の場合はカテゴリ別の仮画像を返します。
 * 画像を差し替える際は public/images/teas/<tea-id>.jpg を配置するだけで自動反映されます。
 */
export function resolveTeaImageMap(teas: Tea[]): Record<string, string> {
  const teasDir = path.join(process.cwd(), "public", "images", "teas");
  const existingFiles = new Set<string>();

  try {
    if (fs.existsSync(teasDir)) {
      for (const file of fs.readdirSync(teasDir)) {
        existingFiles.add(file);
      }
    }
  } catch {
    // 読み取り不可時はフォールバックへ
  }

  const imageMap: Record<string, string> = {};
  for (const tea of teas) {
    let matched: string | undefined;
    for (const ext of IMAGE_EXTENSIONS) {
      const candidate = `${tea.id}${ext}`;
      if (existingFiles.has(candidate)) {
        matched = `/images/teas/${candidate}`;
        break;
      }
    }
    imageMap[tea.id] = matched ?? CATEGORY_FALLBACK_IMAGES[tea.category] ?? SITE_IMAGES.teaFallback;
  }

  return imageMap;
}
