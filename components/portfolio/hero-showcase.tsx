"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { projects, siteContent, socialLinks } from "@/data/portfolio";

import { ArrowUpRightIcon, HorizontalArrowIcon } from "./icons";

function formatCounter(value: number) {
  return value.toString().padStart(2, "0");
}

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalProjects = projects.length;
  const hasProjects = totalProjects > 0;
  const safeIndex = hasProjects ? activeIndex % totalProjects : 0;
  const activeProject = hasProjects ? projects[safeIndex] : null;

  const heroNavigation = [
    { label: "Projects", href: "/" },
    { label: "About", href: "/about" },
  ] as const;

  const showPreviousProject = () => {
    if (!hasProjects) {
      return;
    }

    setActiveIndex((current) => (current - 1 + totalProjects) % totalProjects);
  };

  const showNextProject = () => {
    if (!hasProjects) {
      return;
    }

    setActiveIndex((current) => (current + 1) % totalProjects);
  };

  const projectTitle = activeProject?.title ?? siteContent.hero.headline;
  const projectMetaPrimary = activeProject?.metaPrimary ?? siteContent.hero.metaPrimary;
  const projectMetaSecondary =
    activeProject?.metaSecondary ?? siteContent.hero.metaSecondary;
  const projectDescription =
    activeProject?.heroDescription ?? siteContent.hero.intro;
  const projectLink = activeProject?.liveLink ?? "/";
  const projectImage = activeProject?.image ?? siteContent.hero.profileImage;
  const projectBackground = activeProject?.heroBackground ?? "#cdd2da";
  const projectTechnologies = activeProject?.technologies ?? [];

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative h-[100dvh] overflow-hidden text-[#111111] transition-[background-color] duration-500"
      style={{ backgroundColor: projectBackground }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.42),transparent_34%),radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.28),transparent_22%),radial-gradient(circle_at_84%_50%,rgba(0,0,0,0.12),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_160px_rgba(0,0,0,0.12),inset_0_-24px_80px_rgba(0,0,0,0.1)]" />

      <div className="relative z-10 flex h-full flex-col px-6 py-5 sm:px-8 lg:px-10">
        <header className="mx-auto flex w-full max-w-[1760px] items-center justify-between gap-6 text-[11px] uppercase tracking-[0.18em] text-black/58">
          <div className="flex items-center gap-8 sm:gap-12">
            <Link
              href="/"
              className="text-sm font-semibold tracking-[0.28em] text-black"
            >
              {siteContent.hero.compactBrand}
            </Link>
            <p className="hidden sm:block">{siteContent.hero.locationLine}</p>
          </div>

          <div className="flex items-center gap-4 sm:gap-8">
            <nav aria-label="Primary hero navigation">
              <ul className="flex items-center gap-3 sm:gap-5">
                {heroNavigation.map((link, index) => (
                  <li key={link.href} className="flex items-center gap-3 sm:gap-5">
                    {index > 0 ? (
                      <span aria-hidden="true" className="text-black/28">
                        /
                      </span>
                    ) : null}
                    <Link
                      href={link.href}
                      className="transition hover:text-black focus-visible:text-black"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <Link
              href="/about"
              className="block h-5 w-5 rounded-full bg-black transition hover:scale-90 focus-visible:scale-90"
            >
              <span className="sr-only">Open about page</span>
            </Link>
          </div>
        </header>

        <div className="pointer-events-none absolute left-6 top-1/2 hidden -translate-y-1/2 text-xs italic text-black/42 2xl:block">
          {siteContent.hero.portfolioLabel}
        </div>
        <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 text-xs italic text-black/42 2xl:block">
          {siteContent.hero.scrollLabel}
        </div>

        <div className="mx-auto flex w-full max-w-[1760px] min-h-0 flex-1 flex-col justify-between pt-4">
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <div
              key={projectTitle}
              className="mx-auto w-full max-w-[1040px] text-center fade-in-up"
            >
              <p className="text-xs font-medium uppercase tracking-[0.34em] text-black/42">
                {siteContent.hero.eyebrow}
              </p>
              <h1
                id="hero-title"
                className="mt-5 font-sans text-[clamp(3.7rem,9.4vh,8.4rem)] font-light italic leading-[0.82] tracking-[-0.085em] text-black"
              >
                {projectTitle}
              </h1>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-[11px] uppercase tracking-[0.18em] text-black/48">
                <span>{projectMetaPrimary}</span>
                <span aria-hidden="true" className="h-px w-8 bg-black/18" />
                <span>{projectMetaSecondary}</span>
              </div>

              <div className="mx-auto mt-7 grid max-w-[760px] gap-6 md:grid-cols-[minmax(0,24rem)_auto] md:items-center md:justify-between">
                <p className="mx-auto max-w-[24rem] text-left text-[clamp(1rem,2.3vh,1.48rem)] leading-[1.06] text-black/60 md:mx-0">
                  {projectDescription}
                </p>

                <div className="flex justify-center md:justify-end">
                  <a
                    href={projectLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 rounded-full border border-black/35 px-6 py-3 text-sm font-medium uppercase tracking-[0.14em] text-black transition hover:bg-black hover:text-white"
                  >
                    <span>{siteContent.hero.ctaLabel}</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid items-end gap-6 pb-1 md:grid-cols-[clamp(10rem,16vh,12.5rem)_minmax(18rem,26rem)_clamp(10rem,16vh,12.5rem)] md:justify-between">
            <div className="flex justify-start">
              <div className="relative h-[clamp(10rem,16vh,12.5rem)] w-[clamp(10rem,16vh,12.5rem)] shrink-0 rounded-full border border-black/16">
                <span className="pointer-events-none absolute left-1/2 top-1/2 h-[64%] w-px -translate-x-1/2 -translate-y-1/2 rotate-45 bg-black/16" />

                <p className="pointer-events-none absolute left-1/2 top-5 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-black/42">
                  {siteContent.hero.counterLabelTop}
                </p>
                <p className="pointer-events-none absolute left-1/2 bottom-5 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-black/42">
                  {siteContent.hero.counterLabelBottom}
                </p>

                <span className="pointer-events-none absolute left-[34%] top-[33%] -translate-x-1/2 -translate-y-1/2 text-[clamp(2.6rem,5.2vh,3.6rem)] font-light leading-none tracking-[-0.08em] text-black">
                  {hasProjects ? formatCounter(safeIndex + 1) : "00"}
                </span>
                <span className="pointer-events-none absolute left-[66%] top-[67%] -translate-x-1/2 -translate-y-1/2 text-[clamp(2.6rem,5.2vh,3.6rem)] font-light leading-none tracking-[-0.08em] text-black">
                  {formatCounter(totalProjects)}
                </span>

                <button
                  type="button"
                  onClick={showPreviousProject}
                  aria-label="Show previous project"
                  disabled={!hasProjects}
                  className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-black/55 transition hover:bg-black/8 hover:text-black"
                >
                  <HorizontalArrowIcon className="h-4 w-7 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={showNextProject}
                  aria-label="Show next project"
                  disabled={!hasProjects}
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-black/55 transition hover:bg-black/8 hover:text-black"
                >
                  <HorizontalArrowIcon className="h-4 w-7" />
                </button>
              </div>
            </div>

            <div className="space-y-3 md:pb-1">
              <p className="max-w-sm text-[0.9rem] uppercase leading-[1.02] tracking-[0.02em] text-black/58 sm:text-[0.95rem]">
                {siteContent.hero.supportingText}
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-black/48">
                {projectTechnologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-black/48">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-black focus-visible:text-black"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <div
                key={projectImage}
                className="h-[clamp(10rem,16vh,12.5rem)] w-[clamp(10rem,16vh,12.5rem)] overflow-hidden rounded-full bg-black/10 ring-1 ring-black/10 fade-in-up"
              >
                <Image
                  src={projectImage}
                  alt={activeProject ? `Placeholder preview for ${projectTitle}` : siteContent.hero.profileImageAlt}
                  width={960}
                  height={960}
                  sizes="220px"
                  className="h-full w-full object-cover grayscale contrast-110"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
