"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { taagHeroBackgroundImages } from "@/lib/taag-visuals";

export function HomeHeroBackground() {
  const [image, setImage] = useState(taagHeroBackgroundImages[0]);

  useEffect(() => {
    const index = Math.floor(Math.random() * taagHeroBackgroundImages.length);
    const frame = window.requestAnimationFrame(() => {
      setImage(taagHeroBackgroundImages[index]);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <Image
        src={image.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className={`object-cover ${image.imageClassName ?? "object-center"}`}
      />
      {/* Deep gradient overlay — dark at bottom, lighter at top */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-deep/92 via-brand-blue-deep/55 to-brand-blue-deep/30" />
      {/* Left-side vignette for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-deep/70 via-brand-blue-deep/20 to-transparent" />
    </div>
  );
}
