"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ExternalLink,
  CheckCircle,
  Sparkles,
  Globe,
  Star,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import { PROJECTS, Project } from "@/data/portfolioData";

// Static map ensures Tailwind CSS compiler generates utility rules
const ASPECT_RATIO_CLASSES: Record<string, string> = {
  "aspect-[2/1]": "aspect-[2/1]",
  "aspect-[16/9]": "aspect-[16/9]",
  "aspect-[16/10]": "aspect-[16/10]",
  "2/1": "aspect-[2/1]",
  "16/9": "aspect-[16/9]",
  "16/10": "aspect-[16/10]",
};

function getAspectRatioCSS(ratio?: string): string {
  if (!ratio) return "16 / 9";
  if (ratio.includes("2/1")) return "2 / 1";
  if (ratio.includes("16/9")) return "16 / 9";
  if (ratio.includes("16/10")) return "16 / 10";
  if (ratio.includes("4/3")) return "4 / 3";
  const match = ratio.match(/aspect-\[(.+)\]/);
  if (match) return match[1].replace("/", " / ");
  return ratio;
}

function ProjectCard({ project, idx }: { project: Project; idx: number }) {
  const isReversed = idx % 2 === 1;
  const isPrimary = project.isPrimary;

  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [
          {
            title: project.title,
            image: project.image,
            aspectRatio: project.aspectRatio || "aspect-[16/9]",
          },
        ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const currentItem = gallery[activeIdx] || gallery[0];
  const currentImage = currentItem.image;
  const currentRatio =
    currentItem.aspectRatio || project.aspectRatio || "aspect-[16/9]";
  const currentFit = currentItem.objectFit || "cover";

  return (
    <div
      className={`group rounded-3xl bg-white dark:bg-slate-950 overflow-hidden transition-all duration-300 ${
        isPrimary
          ? "border-2 border-emerald-500/70 dark:border-emerald-500/50 shadow-2xl ring-4 ring-emerald-500/10"
          : "border border-slate-200 dark:border-slate-800/90 shadow-xl hover:border-emerald-500/50"
      }`}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-0 items-center ${
          isReversed ? "lg:flex-row-reverse" : ""
        }`}
      >
        {/* Mockup Column: Browser Frame + Gallery Bar */}
        <div
          className={`lg:col-span-6 relative p-4 sm:p-6 lg:p-8 bg-slate-900 flex flex-col items-center justify-center border-b lg:border-b-0 ${
            isReversed
              ? "lg:order-2 lg:border-l lg:border-slate-800"
              : "lg:border-r lg:border-slate-800"
          }`}
        >
          {/* Browser Shell Frame */}
          <div className="relative w-full rounded-xl overflow-hidden shadow-2xl border border-slate-700/80 bg-slate-950 group-hover:scale-[1.01] transition-transform duration-500">
            {/* Browser Window Bar */}
            <div className="flex items-center space-x-2 px-4 py-2.5 bg-slate-800/90 border-b border-slate-700/80 text-xs text-slate-400">
              <div className="flex items-center space-x-1.5 shrink-0">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <div className="flex-1 text-center font-mono text-[11px] text-slate-300 bg-slate-900/80 py-0.5 px-3 rounded-md truncate">
                🔒 {project.website}
              </div>
              {gallery.length > 1 && (
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="p-1 rounded hover:bg-slate-700/60 text-slate-400 hover:text-white transition-colors"
                  title="Expand full-resolution screenshot"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Actual Project Image */}
            <div
              className={`relative w-full bg-slate-950 overflow-hidden ${
                ASPECT_RATIO_CLASSES[currentRatio] || ""
              }`}
              style={{
                aspectRatio: getAspectRatioCSS(currentRatio),
              }}
            >
              <Image
                src={currentImage}
                alt={`${project.title} - ${currentItem.title}`}
                fill
                unoptimized
                priority={isPrimary && activeIdx === 0}
                loading={isPrimary && activeIdx === 0 ? "eager" : "lazy"}
                className={`w-full h-full ${
                  currentFit === "contain"
                    ? "object-contain object-center"
                    : "object-cover object-top"
                }`}
              />

              {/* Subtle hover expand pill */}
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-emerald-600 text-slate-200 hover:text-white border border-slate-700/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-200 text-xs flex items-center gap-1.5 shadow-lg"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="text-[11px] font-medium">View Full</span>
              </button>
            </div>
          </div>

          {/* Gallery Thumbnail Selector */}
          {gallery.length > 1 && (
            <div className="w-full mt-3.5 pt-2 border-t border-slate-800/80">
              <div className="flex items-center justify-between text-xs font-mono mb-2 px-0.5">
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold truncate text-[11px]">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span className="truncate">{currentItem.title}</span>
                </span>
                <span className="text-slate-500 text-[10px] shrink-0 ml-2">
                  {activeIdx + 1} / {gallery.length} views
                </span>
              </div>

              {/* Thumbnails Row */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-700/60 scrollbar-track-slate-900">
                {gallery.map((item, tIdx) => {
                  const isActive = tIdx === activeIdx;
                  return (
                    <button
                      key={tIdx}
                      type="button"
                      onClick={() => setActiveIdx(tIdx)}
                      title={item.title}
                      className={`relative flex-shrink-0 w-16 sm:w-20 aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all duration-200 focus:outline-none ${
                        isActive
                          ? "border-emerald-500 ring-2 ring-emerald-500/40 shadow-lg scale-105"
                          : "border-slate-700/80 hover:border-slate-500 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        unoptimized
                        className="object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Information & Details */}
        <div
          className={`lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6 ${
            isReversed ? "lg:order-1" : ""
          }`}
        >
          <div>
            {/* Badge & Category */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {isPrimary ? (
                <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>PRIMARY FEATURED PROJECT</span>
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/80">
                  {project.badge}
                </span>
              )}

              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {project.category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {project.title}
            </h3>

            {/* Description */}
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>

            {/* Tech Stack Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Highlights */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
            <h4 className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Key Deliverables
            </h4>
            <div className="space-y-1.5">
              {project.highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start space-x-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Website Button */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-white transition-all text-sm shadow-md focus:outline-none ${
                isPrimary
                  ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20"
                  : "bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-700"
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>Visit Live Platform</span>
              <ExternalLink className="w-4 h-4 ml-1" />
            </a>

            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              {project.website.replace("https://", "")}
            </span>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[92vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-950 text-white">
              <div className="flex items-center space-x-3 truncate">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/80">
                  {project.title}
                </span>
                <span className="text-sm font-semibold text-slate-200 truncate">
                  {currentItem.title}
                </span>
                <span className="text-xs text-slate-500 font-mono hidden sm:inline">
                  ({activeIdx + 1} of {gallery.length})
                </span>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Visit Demo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  title="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Lightbox Image */}
            <div className="relative flex-1 min-h-[300px] max-h-[68vh] p-4 bg-slate-950/80 flex items-center justify-center overflow-auto">
              <div className="relative w-full h-full max-h-[64vh] flex items-center justify-center">
                <img
                  src={currentImage}
                  alt={`${project.title} - ${currentItem.title}`}
                  className="max-h-[64vh] max-w-full w-auto h-auto object-contain rounded-lg shadow-2xl"
                />
              </div>

              {/* Prev / Next controls */}
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx((prev) =>
                        prev > 0 ? prev - 1 : gallery.length - 1
                      );
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-emerald-600 text-white border border-slate-700 backdrop-blur-md shadow-xl transition-all"
                    title="Previous Screenshot"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx((prev) =>
                        prev < gallery.length - 1 ? prev + 1 : 0
                      );
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-emerald-600 text-white border border-slate-700 backdrop-blur-md shadow-xl transition-all"
                    title="Next Screenshot"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Filmstrip Footer */}
            {gallery.length > 1 && (
              <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-center gap-2 overflow-x-auto">
                {gallery.map((thumb, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`relative w-14 h-9 rounded-md overflow-hidden border transition-all ${
                      idx === activeIdx
                        ? "border-emerald-500 ring-2 ring-emerald-500/50 scale-105"
                        : "border-slate-800 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={thumb.image}
                      alt={thumb.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-slate-50/60 dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/80">
            Featured Case Studies
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Production Web Platforms
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Real-world applications built with modern web stacks, focusing on
            conversion, performance, and scale.
          </p>
          <div className="w-12 h-1 bg-emerald-500 rounded-full mt-4" />
        </div>

        {/* Projects Stack Grid */}
        <div className="space-y-16">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
