"use client";

import { useEffect, useMemo, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

type Grid = {
  rows: number;
  cols: number;
};

const DEFAULT_GRIDS: Record<string, Grid> = {
  "6x4": { rows: 4, cols: 6 },
  "8x8": { rows: 8, cols: 8 },
  "8x3": { rows: 3, cols: 8 },
  "4x6": { rows: 6, cols: 4 },
  "3x8": { rows: 8, cols: 3 },
};

type PredefinedGridKey = keyof typeof DEFAULT_GRIDS;

interface PixelImageProps {
  /** next/image supports either a URL string or a StaticImport */
  src: string | StaticImageData;
  alt?: string;

  /** Use one of the predefined grids (default: 6x4) */
  grid?: PredefinedGridKey;

  /** Or pass a custom grid; must be within 1..16 for rows/cols */
  customGrid?: Grid;

  /** Enables grayscale → color animation */
  grayscaleAnimation?: boolean;

  /** Fade-in duration for each pixel piece (ms) */
  pixelFadeInDuration?: number;

  /** Max random delay for pixel fade-in start (ms) */
  maxAnimationDelay?: number;

  /** Delay before color is revealed (ms) */
  colorRevealDelay?: number;

  /** Optional next/image props */
  priority?: boolean;
  blurDataURL?: string;

  /** Tailwind/extra classes for the container */
  containerClassName?: string;
}

/**
 * PixelImage (next/image version)
 * - Uses a grid of absolutely-positioned "pieces" with clip-path
 * - Each piece is a next/image <Image fill /> that animates in
 */
export const PixelImage = ({
  src,
  alt = "Decorative image",
  grid = "6x4",
  grayscaleAnimation = true,
  pixelFadeInDuration = 1000,
  maxAnimationDelay = 1200,
  colorRevealDelay = 1300,
  customGrid,
  priority = false,
  blurDataURL,
  containerClassName,
}: PixelImageProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showColor, setShowColor] = useState(false);

  const MIN_GRID = 1;
  const MAX_GRID = 16;

  const { rows, cols } = useMemo(() => {
    const isValidGrid = (g?: Grid) => {
      if (!g) return false;
      const { rows, cols } = g;
      return (
        Number.isInteger(rows) &&
        Number.isInteger(cols) &&
        rows >= MIN_GRID &&
        cols >= MIN_GRID &&
        rows <= MAX_GRID &&
        cols <= MAX_GRID
      );
    };

    return isValidGrid(customGrid) ? (customGrid as Grid) : DEFAULT_GRIDS[grid];
  }, [customGrid, grid]);

  useEffect(() => {
    setIsVisible(true);
    const colorTimeout = setTimeout(() => setShowColor(true), colorRevealDelay);
    return () => clearTimeout(colorTimeout);
  }, [colorRevealDelay]);

  const pieces = useMemo(() => {
    const total = rows * cols;
    return Array.from({ length: total }, (_, index) => {
      const row = Math.floor(index / cols);
      const col = index % cols;

      const clipPath = `polygon(
        ${col * (100 / cols)}% ${row * (100 / rows)}%,
        ${(col + 1) * (100 / cols)}% ${row * (100 / rows)}%,
        ${(col + 1) * (100 / cols)}% ${(row + 1) * (100 / rows)}%,
        ${col * (100 / cols)}% ${(row + 1) * (100 / rows)}%
      )`;

      const delay = Math.random() * maxAnimationDelay;
      return { clipPath, delay };
    });
  }, [rows, cols, maxAnimationDelay]);

  return (
    <div
      className={cn(
        // Keep your default footprint; next/image fill relies on a positioned parent
        "relative  select-none aspect-square min-h-[280px]",
        containerClassName
      )}
    >
      {pieces.map((piece, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-all ease-out",
            isVisible ? "opacity-100" : "opacity-0"
          )}
          style={{
            clipPath: piece.clipPath,
            transitionDelay: `${piece.delay}ms`,
            transitionDuration: `${pixelFadeInDuration}ms`,
          }}
        >
          <Image
            src={src}
            alt={`${alt} – piece ${index + 1}`}
            fill
            sizes="(min-width: 768px) 24rem, 18rem" /* md:w-96 (24rem), else 18rem */
            priority={priority}
            placeholder={blurDataURL ? "blur" : "empty"}
            blurDataURL={blurDataURL}
            className={cn(
              "z-[1] rounded-[2.5rem] object-cover",
              grayscaleAnimation && (showColor ? "grayscale-0" : "grayscale")
            )}
            style={{
              transition: grayscaleAnimation
                ? `filter ${pixelFadeInDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`
                : "none",
            }}
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
};
