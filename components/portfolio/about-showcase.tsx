import Image from "next/image";
import Link from "next/link";

import {
  aboutActionLinks,
  aboutAwards,
  aboutClients,
  aboutMilestones,
  siteContent,
} from "@/data/portfolio";

import { ArrowUpRightIcon } from "./icons";

export function AboutShowcase() {
  const topNavigation = [
    { label: "Projects", href: "/" },
    { label: "About", href: "/about" },
  ] as const;
  const titleLines = siteContent.about.panelTitle.split("\n");
  const awardsTitleLines = siteContent.about.awardsTitle.split("\n");
  const clientsTitleLines = siteContent.about.clientsTitle.split("\n");
  const rightsLines = siteContent.about.rightsText.split("\n");

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="about-panel relative h-[100dvh] overflow-hidden"
    >
      <div className="relative z-10 mx-auto h-full max-w-[1920px] px-6 py-5 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between gap-6 text-[11px] uppercase tracking-[0.18em] text-white/65">
          <div className="flex items-center gap-8 sm:gap-12">
            <Link
              href="/"
              className="text-sm font-semibold tracking-[0.28em] text-white"
            >
              {siteContent.hero.compactBrand}
            </Link>
            <p className="hidden sm:block">{siteContent.hero.locationLine}</p>
          </div>

          <div className="flex items-center gap-4 sm:gap-8">
            <nav aria-label="About section navigation">
              <ul className="flex items-center gap-3 sm:gap-5">
                {topNavigation.map((link, index) => (
                  <li key={link.href} className="flex items-center gap-3 sm:gap-5">
                    {index > 0 ? (
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                    ) : null}
                    <Link
                      href={link.href}
                      className="transition hover:text-white focus-visible:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <Link
              href="/"
              className="block h-5 w-5 rounded-full bg-white transition hover:scale-90 focus-visible:scale-90"
            >
              <span className="sr-only">Back to home page</span>
            </Link>
          </div>
        </header>

        <div className="relative hidden h-[calc(100%-2.8rem)] lg:block">
          <div className="absolute left-[3.4%] top-[12.1%] z-20 w-[18.8%] max-w-[19.5rem]">
            <h2
              id="about-title"
              className="font-sans text-[clamp(4rem,6vw,6.1rem)] font-light leading-[0.82] tracking-[-0.084em] text-white"
            >
              {titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-[4.1vh] max-w-[20rem] text-[clamp(0.92rem,1vw,1.12rem)] leading-[1.04] tracking-[-0.03em] text-white/74">
              {siteContent.about.intro}
            </p>
          </div>

          <div className="absolute left-[43%] top-[12%] z-20 w-[20.8%]">
            <div className="grid grid-cols-[8.4rem_1fr] gap-4">
              <div className="pt-1 font-sans text-[clamp(1.75rem,1.95vw,2.3rem)] font-medium leading-[0.93] tracking-[-0.05em] text-white/88">
                {awardsTitleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>

              <div className="space-y-4 pt-1 text-[clamp(0.78rem,0.74vw,0.92rem)] uppercase tracking-[-0.01em] text-white/56">
                {aboutAwards.map((group) => (
                  <div key={group.label} className="space-y-1">
                    <p className="font-semibold text-white/78">{group.label}</p>
                    {group.items.map((item) => (
                      <p key={item} className="leading-[1.05]">
                        {item}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute right-[4.8%] top-[12%] z-20 w-[19.4%]">
            <div className="grid grid-cols-[7.4rem_1fr] gap-4">
              <div className="pt-1 font-sans text-[clamp(1.75rem,1.95vw,2.3rem)] font-medium leading-[0.93] tracking-[-0.05em] text-white/88">
                {clientsTitleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>

              <div className="space-y-4 pt-1 text-[clamp(0.78rem,0.74vw,0.92rem)] uppercase tracking-[-0.01em] text-white/56">
                {aboutClients.map((group) => (
                  <div key={group.label} className="space-y-1">
                    <p className="font-semibold text-white/78">{group.label}</p>
                    {group.items.map((item) => (
                      <p key={item} className="leading-[1.05]">
                        {item}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-[4.2%] left-[3.4%] z-20 flex flex-col gap-2">
            {aboutActionLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/28 px-3.5 py-1.5 text-[0.74rem] font-medium uppercase tracking-[0.06em] text-white/82 transition hover:border-white/54 hover:bg-white/8 hover:text-white"
              >
                <span>{link.label}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <div className="absolute bottom-[4.1%] left-[17.8%] z-0 h-[31%] w-[66.5%]">
            <article className="about-circle absolute bottom-[0.1rem] left-0 flex h-[12.4rem] w-[12.4rem] flex-col items-center justify-between rounded-full px-5 py-5 text-center">
              <p className="text-[0.7rem] uppercase tracking-[0.16em] text-white/56">
                {aboutMilestones[0]?.topLabel}
              </p>
              <p className="font-sans text-[2.8rem] font-light leading-none tracking-[-0.08em] text-white/90">
                {aboutMilestones[0]?.value}
              </p>
              <p className="text-[0.7rem] uppercase tracking-[0.16em] text-white/56">
                {aboutMilestones[0]?.bottomLabel}
              </p>
            </article>

            <article className="about-circle absolute bottom-[34%] left-[31.5%] flex h-[13.2rem] w-[13.2rem] flex-col items-center justify-between rounded-full px-5 py-5 text-center">
              <p className="text-[0.7rem] uppercase tracking-[0.16em] text-white/56">
                {aboutMilestones[1]?.topLabel}
              </p>
              <p className="font-sans text-[3rem] font-light leading-none tracking-[-0.08em] text-white/90">
                {aboutMilestones[1]?.value}
              </p>
              <p className="text-[0.7rem] uppercase tracking-[0.16em] text-white/56">
                {aboutMilestones[1]?.bottomLabel}
              </p>
            </article>

            <article className="about-circle absolute bottom-[0.1rem] left-[58.5%] -translate-x-4 flex h-[12.4rem] w-[12.4rem] flex-col items-center justify-between rounded-full px-5 py-5 text-center">
              <p className="text-[0.7rem] uppercase tracking-[0.16em] text-white/56">
                {aboutMilestones[2]?.topLabel}
              </p>
              <p className="font-sans text-[2.8rem] font-light leading-none tracking-[-0.08em] text-white/90">
                {aboutMilestones[2]?.value}
              </p>
              <p className="text-[0.7rem] uppercase tracking-[0.16em] text-white/56">
                {aboutMilestones[2]?.bottomLabel}
              </p>
            </article>

            <div className="absolute bottom-[0.1rem] right-[0.4rem] z-10 h-[12.1rem] w-[12.1rem] overflow-hidden rounded-full ring-1 ring-white/14">
              <Image
                src={siteContent.about.portraitImage}
                alt={siteContent.about.portraitAlt}
                width={800}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="absolute bottom-[1.8%] right-[1.6%] z-20 text-right text-[0.68rem] uppercase leading-[1.02] tracking-[0.02em] text-white/58">
            {rightsLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <div className="grid h-[calc(100%-2.8rem)] content-between gap-6 py-6 lg:hidden">
          <div className="grid gap-8">
            <div className="max-w-[19rem] space-y-4">
              <h2
                id="about-title-mobile"
                className="font-sans text-[clamp(3.6rem,17vw,5.2rem)] font-light leading-[0.84] tracking-[-0.08em] text-white"
              >
                {titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="max-w-[18rem] text-[1.05rem] leading-[1.08] tracking-[-0.02em] text-white/74">
                {siteContent.about.intro}
              </p>
            </div>

            <div className="grid gap-6">
              <div className="grid gap-3">
                <div className="font-sans text-[1.7rem] font-medium leading-[0.94] tracking-[-0.05em] text-white/88">
                  {awardsTitleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
                <div className="space-y-3 text-sm uppercase tracking-[0.01em] text-white/58">
                  {aboutAwards.map((group) => (
                    <div key={group.label} className="space-y-1">
                      <p className="font-semibold text-white/78">{group.label}</p>
                      {group.items.map((item) => (
                        <p key={item} className="leading-[1.08]">
                          {item}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3">
                <div className="font-sans text-[1.7rem] font-medium leading-[0.94] tracking-[-0.05em] text-white/88">
                  {clientsTitleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
                <div className="space-y-3 text-sm uppercase tracking-[0.01em] text-white/58">
                  {aboutClients.map((group) => (
                    <div key={group.label} className="space-y-1">
                      <p className="font-semibold text-white/78">{group.label}</p>
                      {group.items.map((item) => (
                        <p key={item} className="leading-[1.08]">
                          {item}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="flex flex-wrap items-end justify-center gap-3">
              {aboutMilestones.map((milestone, index) => {
                const sizeClass =
                  index === 1
                    ? "h-[10rem] w-[10rem]"
                    : "h-[9rem] w-[9rem]";

                return (
                  <article
                    key={`${milestone.value}-${milestone.topLabel}-mobile`}
                    className={`about-circle flex shrink-0 flex-col items-center justify-between rounded-full px-4 py-4 text-center ${sizeClass}`}
                  >
                    <p className="text-[0.62rem] uppercase tracking-[0.16em] text-white/56">
                      {milestone.topLabel}
                    </p>
                    <p className="font-sans text-[2.3rem] font-light leading-none tracking-[-0.08em] text-white/90">
                      {milestone.value}
                    </p>
                    <p className="text-[0.62rem] uppercase tracking-[0.16em] text-white/56">
                      {milestone.bottomLabel}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                {aboutActionLinks.slice(0, 2).map((link) => (
                  <a
                    key={`${link.label}-mobile`}
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                    className="inline-flex items-center gap-2 rounded-full border border-white/28 px-3 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.06em] text-white/82"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRightIcon className="h-3 w-3" />
                  </a>
                ))}
              </div>

              <div className="h-[8.75rem] w-[8.75rem] overflow-hidden rounded-full ring-1 ring-white/14">
                <Image
                  src={siteContent.about.portraitImage}
                  alt={siteContent.about.portraitAlt}
                  width={800}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
