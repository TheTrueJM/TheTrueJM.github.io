"use client";

import { useId, useState } from "react";
import { Project } from "@/data/types";
import Icon from "@/components/Icon";
import MediaOverlay from "@/components/MediaOverlay";


export default function ProjectCard({ project, isReversed }: { project: Project; isReversed: boolean }) {
  const [mediaIndex, setMediaIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const descriptionId = useId();

  const handleNext = () => setMediaIndex((prev) => (prev + 1) % project.media.length);
  const handlePrev = () => setMediaIndex((prev) => (prev - 1 + project.media.length) % project.media.length);

  const currentMedia = project.media[mediaIndex];
  const isImage = currentMedia.type === "image";

  return (
    <div className={`flex flex-col lg:flex-row gap-10 ${isReversed ? "lg:flex-row-reverse" : ""}`}>
      {/* Media Section - square, flat design */}
      <div className="w-full lg:w-md shrink-0">
        <div className="w-full h-64 lg:h-80 bg-background-subtle border border-border-subtle rounded-lg overflow-hidden relative group project-card-media surface-transition">
          {isImage ? (
            <button
              onClick={() => setIsOverlayOpen(true)}
              className="w-full h-full block cursor-zoom-in"
              aria-label={`View ${currentMedia.label} fullscreen`}
            >
              <img
                src={currentMedia.url}
                alt={currentMedia.label}
                className="w-full h-full object-contain flex items-center justify-center"
              />
            </button>
          ) : isOverlayOpen ? (
            // Unmount the card's video while the fullscreen copy is open, so they don't both play
            <div className="w-full h-full" />
          ) : (
            <iframe
              src={currentMedia.url}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}
          
          <button
            onClick={() => setIsOverlayOpen(true)}
            className="absolute top-3 right-3 z-10 w-9 h-9 bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white flex items-center justify-center transition-colors duration-200"
            aria-label={`View ${currentMedia.label} fullscreen`}
            title="View fullscreen"
          >
            <Icon baseIconName="fullscreen-light" size={20} className="text-lg" alt="Fullscreen" />
          </button>

          {/* Media counter */}
          {project.media.length > 1 && (
            <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[12px] font-mono px-2 py-0.5">
              {mediaIndex + 1} / {project.media.length}
            </div>
          )}

          {/* Carousel controls - shown while hovering the media, always shown on touch screens */}
           {project.media.length > 1 && (
             <>
               <div className="absolute inset-y-0 left-0 pl-2 flex items-center">
                 <button
                   onClick={handlePrev}
                   className="w-9 h-9 bg-white/70 hover:bg-white text-primary rounded shadow-sm flex items-center justify-center transition-[opacity,background-color] duration-200 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                   aria-label="Previous image"
                 >
                   <Icon baseIconName="chevron-left-dark" size={20} className="text-lg" alt="Previous" />
                 </button>
               </div>
               <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
                 <button
                   onClick={handleNext}
                   className="w-9 h-9 bg-white/70 hover:bg-white text-primary rounded shadow-sm flex items-center justify-center transition-[opacity,background-color] duration-200 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                   aria-label="Next image"
                 >
                   <Icon baseIconName="chevron-right-dark" size={20} className="text-lg" alt="Next" />
                 </button>
               </div>
             </>
           )}
        </div>
      </div>

      {isOverlayOpen && (
        <MediaOverlay
          media={project.media}
          index={mediaIndex}
          onPrev={handlePrev}
          onNext={handleNext}
          onClose={() => setIsOverlayOpen(false)}
        />
      )}


      {/* Content Section */}
      <div 
        className={`flex-1 flex flex-col justify-center lg:overflow-hidden transition-all duration-300`}
      >
        {/* Title with year */}
        <div>
          <h3 className="font-headline font-semibold text-subheading text-primary">
            {project.title}
            <span className="font-body font-normal text-body-sm text-on-background-muted ml-2">
              ({project.year})
            </span>
          </h3>
        </div>

        {/* Description with scroll - fills remaining space */}
        <div className="relative flex-1 lg:flex-none min-h-0">
          <div
            id={descriptionId}
            className={`
              ${isExpanded ? "max-h-96 lg:max-h-144" : "max-h-32 lg:max-h-48"}
              font-body text-body text-on-background-muted overflow-y-auto scroll-smooth pr-1 custom-scrollbar
            `}
          >
            {project.description.map((paragraph, index) => (
              <p
                key={index}
                className={`${index > 0 ? "mt-3" : ""} last:mb-0`}
              >
                {paragraph}
              </p>
            ))}
          </div>
          
          {/* Expand/collapse button - always visible */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="py-1 -my-1 font-mono text-body-sm text-primary hover:text-accent uppercase tracking-wider hover:underline underline-offset-4 mt-1 mb-3 inline-flex items-center gap-1.5 transition-colors duration-200"
            aria-expanded={isExpanded}
            aria-controls={descriptionId}
          >
            {isExpanded ? "View less" : "View more"}
            <svg
              className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="skill-pill font-mono text-body-sm text-on-background-muted bg-surface-muted border border-border-subtle rounded-lg px-2.5 py-1"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-5 pt-1">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`py-1 -my-1 font-mono text-body-sm text-primary hover:text-accent uppercase tracking-wider hover:underline underline-offset-4 transition-colors duration-200 ${link.icon ? 'flex items-center gap-1.5' : ''}`}
            >
              <Icon baseIconName={link.icon} baseFolderName="links" size={18} className="text-base" alt={link.label} hasThemeVariant={true} />
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}