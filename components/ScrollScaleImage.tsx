"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ScrollTrigger, gsap, registerGsapPlugins } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/animations";

type ScrollScaleImageProps = {
  src: string;
  alt: string;
  className?: string;
  scaleFrom?: number;
  scaleTo?: number;
  yFrom?: number;
  yTo?: number;
  start?: string;
  end?: string;
  sizes?: string;
};

export function ScrollScaleImage({
  src,
  alt,
  className = "",
  scaleFrom = 1,
  scaleTo = 1.2,
  yFrom = 0,
  yTo = 0,
  start = "top bottom",
  end = "bottom top",
  sizes = "100vw",
}: ScrollScaleImageProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!wrapperRef.current || !imageRef.current) {
      return;
    }

    registerGsapPlugins();

    const reducedMotion = prefersReducedMotion();

    const ctx = gsap.context(() => {
      gsap.set(imageRef.current, {
        scale: reducedMotion ? 1 : scaleFrom,
        y: reducedMotion ? 0 : yFrom,
        transformOrigin: "center center",
        force3D: true,
      });

      if (reducedMotion) {
        ScrollTrigger.refresh();
        return;
      }

      gsap.fromTo(
        imageRef.current,
        { scale: scaleFrom, y: yFrom },
        {
          scale: scaleTo,
          y: yTo,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start,
            end,
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [scaleFrom, scaleTo, yFrom, yTo, start, end]);

  const refreshOnLoad = () => {
    ScrollTrigger.refresh();
  };

  return (
    <div
      ref={wrapperRef}
      className={`relative overflow-hidden ${className}`.trim()}
    >
      <div
        ref={imageRef}
        className="absolute inset-0 transform-gpu will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
          onLoad={refreshOnLoad}
        />
      </div>
    </div>
  );
}
