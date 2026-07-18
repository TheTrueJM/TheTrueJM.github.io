"use client";

import { useTheme } from "@/components/ThemeProvider";
import Image from "next/image";


interface IconProps {
  baseIconName: string;
  baseFolderName?: string;
  size?: number;
  className?: string;
  alt?: string;
  hasThemeVariant?: boolean;
}


export default function Icon({
  baseIconName,
  baseFolderName = "",
  size = 20,
  className = "",
  alt = "",
  hasThemeVariant = false,
}: IconProps) {
  const { theme } = useTheme();

  // If no icon name provided, render nothing (no space allocated)
  if (!baseIconName || baseIconName.trim() === "") {
    return null;
  }

  let src: string = "/icons/";

  if (baseFolderName && baseFolderName.trim() !== "") {
    src += `${baseFolderName}/`;
  }

  if (hasThemeVariant) {
    const suffix = theme === "light" ? "dark" : "light";
    src += `${baseIconName}-${suffix}.svg`;
  } else {
    // Use single file for icons without theme variants
    src += `${baseIconName}.svg`;
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={className}
      unoptimized
      onError={(e) => {
        // Hide the image if it fails to load (icon not found)
        e.currentTarget.style.display = "none";
      }}
    />
  );
}