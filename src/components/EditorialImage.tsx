"use client";

import React, { useState } from "react";
import { TeaCrestIcon } from "@/components/TeaBrandIcons";

interface EditorialImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  labelOverlay?: string;
}

export function EditorialImage({
  src,
  fallbackSrc = "/images/tea-default.jpg",
  alt,
  className = "",
  aspectClassName = "aspect-[4/3]",
  labelOverlay,
}: EditorialImageProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const primaryFailed = Boolean(failedSrcs[src]);
  const activeSrc = primaryFailed && fallbackSrc ? fallbackSrc : src;
  const failedCompletely =
    primaryFailed && (!fallbackSrc || Boolean(failedSrcs[fallbackSrc]));

  const handleError = () => {
    setFailedSrcs((prev) =>
      prev[activeSrc] ? prev : { ...prev, [activeSrc]: true }
    );
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#EFE9DF] ${aspectClassName} ${className}`}
    >
      {!failedCompletely ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={activeSrc}
          alt={alt}
          onError={handleError}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center border border-[#E8E0D4] bg-[#F3EDE2] p-6 text-center text-[#82796D]">
          <TeaCrestIcon className="mb-3 h-10 w-10 text-[#B59A68]" />
          <span className="font-display text-xs tracking-[0.2em] uppercase text-[#49392D]">
            TEA COLLECTION
          </span>
          <span className="mt-1 text-[11px] tracking-wider text-[#82796D]">
            {labelOverlay ?? "IMAGE PLACEHOLDER"}
          </span>
        </div>
      )}
    </div>
  );
}
