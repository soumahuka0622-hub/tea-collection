export const TEA_CATEGORIES = [
  "インドの紅茶",
  "スリランカの紅茶",
  "中国の紅茶",
  "日本の紅茶",
  "ネパールの紅茶",
  "ケニアの紅茶",
  "その他の国の紅茶",
  "フレーバーティー",
  "ブレンドティー",
  "その他の紅茶",
] as const;

export type TeaCategory = (typeof TEA_CATEGORIES)[number];

export type TeaClassification =
  | "単一産地・銘茶"
  | "季節・フラッシュ"
  | "単一茶園"
  | "品種茶（和紅茶・交配品種）"
  | "伝統製法・工夫紅茶"
  | "フレーバーティー"
  | "クラシックブレンド"
  | "特殊製法・その他";

export interface Tea {
  id: string;
  nameJa: string;
  nameEn: string;
  country: string;
  region: string;
  category: TeaCategory;
  classification: TeaClassification;
  aroma: string;
  taste: string;
  body: string;
  astringency: string;
  liquorColor: string;
  harvestSeason: string;
  brewingTemperature: string;
  brewingTime: string;
  recommendedStyle: string;
  description: string;
  history: string;
  recommendedPairing: string;
  image: string;
  featured?: boolean;
}

export interface TeaOriginCountry {
  id: string;
  nameJa: string;
  nameEn: string;
  tagline: string;
  encyclopediaCountryFilter: string;
  history: string;
  majorRegions: string[];
  representativeTeas: string[];
  characteristics: string;
  harvestSeason: string;
  image: string;
}

export interface TeaGuideSection {
  heading: string;
  body: string[];
  highlights?: { label: string; value: string }[];
}

export interface TeaGuideArticle {
  id: string;
  number: string;
  titleJa: string;
  titleEn: string;
  lead: string;
  readingTime: string;
  image: string;
  sections: TeaGuideSection[];
}

export interface TeaQualification {
  id: string;
  nameJa: string;
  nameEn: string;
  qualificationType: string;
  overview: string;
  certifyingBody: string;
  purpose: string;
  eligibility: string;
  curriculum: string[];
  examFormat: string;
  processSteps: string[];
  fee: string;
  feeNote?: string;
  confirmedDate: string;
  difficulty: string;
  difficultyLevel: 1 | 2 | 3 | 4 | 5;
  studyPeriod: string;
  careerAndActivities: string[];
  officialUrl: string;
  officialSiteName: string;
  distinctionNote?: string;
  comparison: {
    targetLevel: string;
    examStyle: string;
    costTier: string;
    authority: string;
    homeStudyAvailable: string;
  };
}
