import React from "react";
import Link from "next/link";
import { TeaCrestIcon } from "@/components/TeaBrandIcons";
import { CopyrightYear } from "@/components/CopyrightYear";

const FOOTER_NAV = [
  { href: "/", label: "HOME" },
  { href: "/encyclopedia", label: "TEA ENCYCLOPEDIA" },
  { href: "/origin", label: "TEA ORIGIN" },
  { href: "/guide", label: "TEA GUIDE" },
  { href: "/qualification", label: "TEA QUALIFICATION" },
  { href: "/favorites", label: "FAVORITES" },
  { href: "/about", label: "ABOUT" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#B59A68]/40 bg-[#49392D] text-[#F8F5EF]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <TeaCrestIcon className="h-9 w-9 text-[#B59A68]" />
              <div>
                <p className="font-display text-xl font-semibold tracking-[0.22em] text-[#FFFDF9]">
                  TEA COLLECTION
                </p>
                <p className="mt-1 font-display text-[10px] tracking-[0.28em] text-[#B59A68]">
                  THE WORLD OF FINE TEA
                </p>
              </div>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#E8E0D4]/85">
              世界の紅茶の歴史、産地、香り、味わいを体系的に編纂したオンライン紅茶図鑑。
              一杯の紅茶の向こうに広がる風土と文化を、静かな余白とともにご案内します。
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-xs tracking-[0.24em] text-[#B59A68]">
                  CONTENTS
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {FOOTER_NAV.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="font-display text-xs tracking-[0.18em] text-[#F8F5EF]/85 transition-colors hover:text-[#B59A68]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xs tracking-[0.24em] text-[#B59A68]">
                  EDITORIAL POLICY
                </h2>
                <p className="mt-4 text-xs leading-relaxed text-[#E8E0D4]/80">
                  単一産地・季節フラッシュ・単一茶園・品種茶・ブレンドを明確に区別し、
                  実在が確認できる情報のみを収録しています。未確認の項目は推測で補わず
                  「情報未確認」として表記しています。
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#B59A68]/30 pt-8 text-xs text-[#E8E0D4]/70 sm:flex-row">
          <p className="font-display tracking-[0.16em]">
            © <CopyrightYear /> TEA COLLECTION — THE WORLD OF FINE TEA.
          </p>
          <p className="tracking-wider">世界の紅茶を巡るオンライン紅茶図鑑</p>
        </div>
      </div>
    </footer>
  );
}
