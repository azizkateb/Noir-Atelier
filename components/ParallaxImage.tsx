"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { registerGsapPlugins, gsap } from "../lib/gsap";
import { motionDurations, prefersReducedMotion } from "../lib/animations";

type ParallaxImageProps = {
  src: string;
  alt: string;
  sizes?: string;
};

export function ParallaxImage({
  src,
  alt,
  sizes = "(min-width: 1024px) 85rem, 100vw",
}: ParallaxImageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const media = mediaRef.current;

    if (!root || !media) {
      return;
    }

    registerGsapPlugins();
    const reducedMotion = prefersReducedMotion();
    const mm = gsap.matchMedia();

    const context = gsap.context(() => {
      gsap.set(media, {
        scale: reducedMotion ? 1 : 1.06,
        yPercent: 0,
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          media,
          { yPercent: -4, scale: 1.06 },
          {
            yPercent: 4,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: motionDurations.slow,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    }, root);

    return () => {
      mm.revert();
      context.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="frame overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden md:aspect-[16/9]">
        <div ref={mediaRef} className="absolute inset-0 will-change-transform">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
