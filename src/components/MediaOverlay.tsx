"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { MediaItem } from "@/data/types";
import Icon from "@/components/Icon";


interface MediaOverlayProps {
  media: MediaItem[];
  index: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}


const MEDIA_SIZE_CLASSES = "max-w-[calc(100vw-7rem)] md:max-w-[calc(100vw-10rem)] max-h-[calc(100dvh-11rem)]";


export default function MediaOverlay({ media, index, onPrev, onNext, onClose }: MediaOverlayProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const currentMedia = media[index];
  const hasMultiple = media.length > 1;

  const handlersRef = useRef({ onPrev, onNext, onClose });
  handlersRef.current = { onPrev, onNext, onClose };

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previouslyFocused?.focus();
    };
  }, []);

  // Keyboard controls: Escape closes, arrows switch media, Tab stays inside the dialog
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handlersRef.current.onClose();
      } else if (e.key === "ArrowLeft" && hasMultiple) {
        handlersRef.current.onPrev();
      } else if (e.key === "ArrowRight" && hasMultiple) {
        handlersRef.current.onNext();
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button, iframe");
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [hasMultiple]);

  // Clicks on the media or controls should not reach the backdrop (which closes the overlay)
  const stopClick = (e: React.MouseEvent) => e.stopPropagation();

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${currentMedia.label} (${index + 1} of ${media.length})`}
      onClick={onClose}
      className="fixed inset-0 z-100 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center gap-3 px-2 md:px-4 pt-16 pb-6 overlay-fade-in"
    >
      {/* Close button */}
      <button
        ref={closeButtonRef}
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/25 text-white rounded flex items-center justify-center transition-colors duration-200"
        aria-label="Close fullscreen view"
      >
        <Icon baseIconName="cross-light" size={20} className="text-lg" alt="Exit" />
      </button>

      {/* Media label */}
      <p className="font-headline font-medium text-body text-white text-center truncate max-w-full px-12" title={currentMedia.label}>
        {currentMedia.label}
      </p>

      {/* Media with navigation arrows on either side */}
      <div className="flex items-center gap-2 md:gap-4 max-w-full">
        {hasMultiple && (
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="shrink-0 w-9 h-9 md:w-10 md:h-10 bg-white/70 hover:bg-white text-primary rounded flex items-center justify-center transition-colors duration-200"
            aria-label="Previous media"
          >
            <Icon baseIconName="chevron-left-dark" size={20} className="text-lg" alt="Previous" />
          </button>
        )}

        {currentMedia.type === "image" ? (
          <img
            key={currentMedia.url}
            src={currentMedia.url}
            alt={currentMedia.label}
            onClick={stopClick}
            className={`${MEDIA_SIZE_CLASSES} w-auto h-auto object-contain rounded-lg overlay-scale-in`}
          />
        ) : (
          <iframe
            key={currentMedia.url}
            src={currentMedia.url}
            title={currentMedia.label}
            onClick={stopClick}
            className={`${MEDIA_SIZE_CLASSES} w-[min(calc(100vw-7rem),calc((100dvh-11rem)*16/9))] md:w-[min(calc(100vw-10rem),calc((100dvh-11rem)*16/9))] aspect-video rounded-lg bg-black overlay-scale-in`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}

        {hasMultiple && (
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="shrink-0 w-9 h-9 md:w-10 md:h-10 bg-white/70 hover:bg-white text-primary rounded flex items-center justify-center transition-colors duration-200"
            aria-label="Next media"
          >
            <Icon baseIconName="chevron-right-dark" size={20} className="text-lg" alt="Next" />
          </button>
        )}
      </div>

      {/* Media counter */}
      {hasMultiple && (
        <p className="font-mono text-body-sm text-white/70">
          {index + 1} / {media.length}
        </p>
      )}
    </div>,
    document.body
  );
}
