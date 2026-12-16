import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_TEAS } from "@/data/teas";
import { SITE_IMAGES } from "@/data/siteImages";
import { EditorialImage } from "@/components/EditorialImage";
import { TeaCrestIcon, TeaLeafDivider } from "@/components/TeaBrandIcons";

export const metadata: Metadata = {
  title: "ABOUT（TEA COLLECTION について）",
  description:
    "オンライン紅茶図鑑 TEA COLLECTION のコンセプト、編集方針、紅茶の分類基準、および画像管理構造についてのご案内。",
};

const IMAGE_CREDITS = [
  {
    usage: "ダージリン（インドの紅茶）",
    title: "Darjeeling-tea-first-flush-in-cup.jpg",
    author: "David J. Fred",
    license: "CC BY-SA 2.5",
    url: "https://commons.wikimedia.org/wiki/File:Darjeeling-tea-first-flush-in-cup.jpg",
  },
  {
    usage: "インドの茶園（ダージリン）",
    title: "Landscape of Darjeeling,India.jpg",
    author: "Syed Sajidul Islam",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Landscape_of_Darjeeling,India.jpg",
  },
  {
    usage: "アッサム オーソドックス",
    title: "Assam-Tee SFTGFOP1.jpg",
    author: "soultea.de / André Helbig",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Assam-Tee_SFTGFOP1.jpg",
  },
  {
    usage: "ヌワラエリヤ（スリランカの紅茶）",
    title: "Tea-plantation Nuwara Eliya-2567.jpg",
    author: "Bergentroll",
    license: "CC0",
    url: "https://commons.wikimedia.org/wiki/File:Tea-plantation_Nuwara_Eliya-2567.jpg",
  },
  {
    usage: "セイロン ウバ（ハプタレ高地）",
    title: "Haputale, Sri Lanka, Tea plantations in fog.jpg",
    author: "Vyacheslav Argenberg",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Haputale,_Sri_Lanka,_Tea_plantations_in_fog.jpg",
  },
  {
    usage: "祁門紅茶（中国の紅茶）",
    title: "Keemun FTGFOP (1).JPG",
    author: "Whiteness",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Keemun_FTGFOP_(1).JPG",
  },
  {
    usage: "和紅茶（日本の紅茶）",
    title: "Obuchi Sasaba cropped Obuchi Sasaba.jpg",
    author: "SHori",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Obuchi_Sasaba_cropped_Obuchi_Sasaba.jpg",
  },
  {
    usage: "ネパールの紅茶（イラム）",
    title: "Ilam tea garden.jpg",
    author: "Pravinchapagain",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Ilam_tea_garden.jpg",
  },
  {
    usage: "ケニアの紅茶（ケリチョ）",
    title: "KER - Tea pickers working near Kericho, Kenya, 2012.jpg",
    author: "Josep M. Gracia",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:KER_-_Tea_pickers_working_near_Kericho,_Kenya,_2012.jpg",
  },
  {
    usage: "その他の国の紅茶（阿里山茶園）",
    title: "In the Alishan YUYUPAS tea garden.JPG",
    author: "Hughon-zxl",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:In_the_Alishan_YUYUPAS_tea_garden.JPG",
  },
  {
    usage: "フレーバーティー（アールグレイ）",
    title: "Frisch aufgebrühter EarlGrey Tee.jpg",
    author: "soultea.de / André Helbig",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Frisch_aufgebr%C3%BChter_EarlGrey_Tee.jpg",
  },
  {
    usage: "ブレンドティー",
    title: "English teaware.jpg",
    author: "Sgtblackpepper",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:English_teaware.jpg",
  },
  {
    usage: "その他の紅茶",
    title: "Cupof tea003.jpg",
    author: "Hortensja Bukietowa",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Cupof_tea003.jpg",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F8F5EF] pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="text-center">
          <TeaCrestIcon className="mx-auto h-10 w-10 text-[#B59A68]" />
          <p className="mt-4 font-script text-lg text-[#B59A68]">
            Editorial Salon
          </p>
          <p className="font-display text-xs tracking-[0.36em] text-[#B59A68]">
            ABOUT TEA COLLECTION
          </p>
          <h1 className="mt-3 font-retro-cute text-3xl sm:text-4xl font-medium tracking-wider text-[#49392D]">
            一杯の紅茶を、生涯の愉しみに。
          </h1>
          <TeaLeafDivider className="mt-5" />
        </div>

        <div className="mt-12 border border-[#E8E0D4] bg-[#FFFDF9] p-6 sm:p-12 rounded-[2px]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="border border-[#E8E0D4] bg-[#F8F5EF] p-2">
                <EditorialImage
                  src={SITE_IMAGES.aboutHero}
                  alt="TEA COLLECTION について"
                  aspectClassName="aspect-[4/3]"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="font-display text-xs tracking-[0.26em] text-[#B59A68]">
                PHILOSOPHY
              </p>
              <h2 className="mt-2 font-retro-cute text-2xl font-medium text-[#49392D]">
                世界の紅茶文化を静かに編纂する図鑑
              </h2>
              <div className="my-5 h-px w-14 bg-[#B59A68]" />
              <p className="text-sm sm:text-base leading-[1.95] text-[#39332D]/90">
                TEA COLLECTION は、世界各地の紅茶を「図鑑」としての正確さと「ティーサロン」のような落ち着きある読み心地で届けるオンラインアーカイブです。
                現在 {ALL_TEAS.length} 種類以上の紅茶を収録し、紅茶に初めて触れる方から、産地や品種・資格の領域まで深く探求する愛好家の方まで、長く参照できる案内書を目指しています。
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-8 border-t border-[#E8E0D4] pt-10 md:grid-cols-2">
            <div>
              <h3 className="font-display text-xs tracking-[0.24em] text-[#B59A68]">
                01 / EDITORIAL ACCURACY
              </h3>
              <h4 className="mt-2 text-lg font-medium text-[#49392D]">
                分類の厳格さと誠実な情報表記
              </h4>
              <p className="mt-3 text-sm leading-[1.9] text-[#39332D]/85">
                紅茶の世界では、産地の総称（例：ダージリン）、収穫時期の区分（ファーストフラッシュ等）、単一茶園名（マーガレッツホープ茶園等）、品種名（べにふうき、台茶18号等）、そしてブレンドやフレーバーティーが混同されがちです。
                当図鑑ではこれらを明確に区分して掲載するとともに、確証が得られない項目は推測で埋めず「情報未確認」と表記しています。
              </p>
            </div>

            <div>
              <h3 className="font-display text-xs tracking-[0.24em] text-[#B59A68]">
                02 / IMAGE ARCHITECTURE
              </h3>
              <h4 className="mt-2 text-lg font-medium text-[#49392D]">
                写真・ビジュアルの簡単な差し替え構造
              </h4>
              <p className="mt-3 text-sm leading-[1.9] text-[#39332D]/85">
                サイト全体および各紅茶銘柄の画像は、データ設定ファイル（
                <code className="bg-[#F8F5EF] px-1.5 py-0.5 text-xs text-[#49392D]">
                  src/data/siteImages.ts
                </code>
                ）と
                <code className="bg-[#F8F5EF] px-1.5 py-0.5 text-xs text-[#49392D]">
                  public/images/teas/
                </code>
                で一元管理されています。個別銘柄ID名の画像を配置するだけで自動的に読み込まれ、未配置の場合も仮画像へ美しくフォールバックします。
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-[#E8E0D4] pt-10">
            <h3 className="font-display text-xs tracking-[0.24em] text-[#B59A68]">
              03 / IMAGE CREDITS
            </h3>
            <h4 className="mt-2 text-lg font-medium text-[#49392D]">
              フリー素材・画像出典（Wikimedia Commons）
            </h4>
            <p className="mt-3 text-sm leading-[1.85] text-[#39332D]/85">
              注目銘柄および各カテゴリーの一部写真には、Wikimedia Commons のフリーライセンス画像を使用しています。
            </p>
            <ul className="mt-4 grid gap-2.5 text-xs text-[#39332D]/85 sm:grid-cols-2">
              {IMAGE_CREDITS.map((credit) => (
                <li
                  key={credit.title}
                  className="border border-[#E8E0D4] bg-[#F8F5EF]/60 px-3.5 py-2.5 rounded-[2px]"
                >
                  <p className="font-medium text-[#49392D]">{credit.usage}</p>
                  <p className="mt-0.5 text-[#82796D]">
                    {credit.author}（{credit.license}）—{" "}
                    <a
                      href={credit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#B59A68]/60 hover:text-[#49392D]"
                    >
                      Wikimedia Commons
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4 border-t border-[#E8E0D4] pt-10">
            <Link
              href="/encyclopedia"
              className="inline-flex items-center gap-2 border border-[#49392D] bg-[#49392D] px-7 py-3.5 text-xs tracking-[0.2em] text-[#FFFDF9] transition-colors hover:bg-[#39332D]"
            >
              <span>紅茶図鑑を開く</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/qualification"
              className="inline-flex items-center gap-2 border border-[#B59A68] px-7 py-3.5 text-xs tracking-[0.2em] text-[#49392D] transition-colors hover:bg-[#F8F5EF]"
            >
              <span>紅茶の資格を学ぶ</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
