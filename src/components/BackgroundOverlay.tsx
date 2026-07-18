"use client";

import { useTheme } from "@/components/ThemeProvider";
import Image from "next/image";


const DEFAULT_OPACITY = 0.1;

const LIGHT_IMAGE = "/images/background-polygons-light.jpg";
const DARK_IMAGE = "/images/background-polygons-dark.jpg";


export default function BackgroundOverlay({ opacity = DEFAULT_OPACITY }: { opacity?: number; }) {
  const { theme } = useTheme();

  const imageUrl = theme === "light" ? DARK_IMAGE : LIGHT_IMAGE;
  opacity += theme === "light" ? 0.05 : 0;

  return (
    <div className="absolute inset-0 pointer-events-none">
      <Image
        src={imageUrl}
        alt=""
        fill
        className="object-cover"
        style={{ opacity: opacity }}
        unoptimized
      />

      {/* Image attribution (visually hidden, accessible to screen readers) */}
      <div className="sr-only mt-6">
        Background texture designed by <a href="http://www.freepik.com" target="_blank" rel="noopener noreferrer">Freepik</a>
      </div>
    </div>
  );
}