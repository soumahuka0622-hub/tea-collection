import type { Tea } from "@/types/tea";
import { INDIA_TEAS } from "@/data/teas/india";
import { SRILANKA_TEAS } from "@/data/teas/srilanka";
import { CHINA_TEAS } from "@/data/teas/china";
import { JAPAN_TEAS } from "@/data/teas/japan";
import { NEPAL_KENYA_TEAS } from "@/data/teas/nepal_kenya";
import { OTHER_COUNTRY_TEAS } from "@/data/teas/other_countries";
import { SPECIAL_TEAS } from "@/data/teas/flavored_blends_other";

export const ALL_TEAS: Tea[] = [
  ...INDIA_TEAS,
  ...SRILANKA_TEAS,
  ...CHINA_TEAS,
  ...JAPAN_TEAS,
  ...NEPAL_KENYA_TEAS,
  ...OTHER_COUNTRY_TEAS,
  ...SPECIAL_TEAS,
];

const CURATED_FEATURED_IDS = [
  "darjeeling-second-flush",
  "assam-orthodox",
  "ceylon-nuwara-eliya",
  "ceylon-uva",
  "keemun-gongfu",
  "wakocha-benifuuki",
];

const curatedFeatured = CURATED_FEATURED_IDS.map((id) =>
  ALL_TEAS.find((tea) => tea.id === id)
).filter((tea): tea is Tea => Boolean(tea));

export const FEATURED_TEAS: Tea[] =
  curatedFeatured.length === 6
    ? curatedFeatured
    : ALL_TEAS.filter((tea) => tea.featured).slice(0, 6);

export function getTeaById(id: string): Tea | undefined {
  return ALL_TEAS.find((tea) => tea.id === id);
}

export function getTeasByIds(ids: string[]): Tea[] {
  const idSet = new Set(ids);
  return ALL_TEAS.filter((tea) => idSet.has(tea.id));
}
