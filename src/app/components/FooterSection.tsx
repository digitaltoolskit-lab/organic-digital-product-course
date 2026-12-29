import React from "react";
import { pages, posts, support } from "../../content/catalog.ts";

export function BlogPreview({ base }: { base: string }) {
  return (
    <section
      aria-labelledby="blog-heading"
      className="border-t border-green-100 bg-linear-to-b from-[#f6fcf2] to-white px-4 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold tracking-[.16em] text-green-800 uppercase">
              Pro Tools Kit Blog
            </span>
            <h2 id="blog-heading" className="mt-1 font-extrabold tracking-tight text-[#12300a]">
              Learn to sell <em className="font-display text-green-700">organically</em>
            </h2>
          </div>
          <a
            className="inline-flex min-h-11 items-center gap-3 rounded-full bg-green-800 px-5 font-semibold text-white transition-colors hover:bg-green-900"
            href={base + "blog"}
          >
            View all 10 guides <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {[posts[0], posts[4], posts[7]].map((post) => (
            <a
              key={post.slug}
              href={base + "blog/" + post.slug}
              className="group flex items-center gap-4 rounded-2xl border border-green-900/10 bg-white p-3 shadow-[0_8px_28px_-18px_#17491b40] transition hover:border-green-400 motion-safe:hover:-translate-y-1"
            >
              <span
                className="grid h-24 w-20 shrink-0 place-items-center rounded-xl"
                style={{ background: post.tint }}
              >
                <img
                  loading="lazy"
                  alt=""
                  src={base + post.cover + "/en-1-160.webp"}
                  width="52"
                  height="74"
                  className="-rotate-6 rounded-sm shadow-md"
                />
              </span>
              <span>
                <span className="mb-1 block text-xs font-semibold text-green-800">
                  {post.category}
                </span>
                <span className="block font-bold leading-snug text-navy group-hover:text-green-800">
                  {post.title}{" "}
                  <span aria-hidden="true" className="text-green-700">
                    ↗
                  </span>
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FooterSection({ base }: { base: string }) {
  return (
    <footer className="border-t border-[#e4d6b0] bg-sand px-5 pt-9 pb-6 text-sm text-[#33432e]">
      <div className="mx-auto grid max-w-[1100px] grid-cols-[.8fr_1.25fr] gap-4 sm:grid-cols-2 sm:gap-7 lg:grid-cols-[1fr_.75fr_1.45fr]">
        <div className="col-span-2 lg:col-span-1">
          <a href={base} className="inline-block">
            <img
              src={base + "pro-tools-kit.png"}
              alt="Pro Tools Kit home"
              width="132"
              height="46"
              loading="lazy"
            />
          </a>
          <p className="mt-2 max-w-[32ch] leading-relaxed">
            Practical guides for creating and selling digital products organically.
          </p>
          <a
            className="mt-2 inline-block py-2 font-semibold text-green-800 hover:underline"
            href={"mailto:" + support.email}
          >
            {support.email}
          </a>
        </div>
        <nav aria-label="Explore" className="flex flex-col items-start">
          <strong className="mb-2 text-base text-navy">Explore</strong>
          <a href={base + "#bundle"}>E-book bundle</a>
          <a href={base + "blog"}>Blog</a>
          <a href={base + "about-us"}>{pages["about-us"]}</a>
          <a href={base + "contact-us"}>{pages["contact-us"]}</a>
        </nav>
        <nav aria-label="Policies" className="flex flex-col items-start">
          <strong className="mb-2 text-base text-navy">Policies</strong>
          {Object.entries(pages)
            .slice(2)
            .map(([path, label]) => (
              <a key={path} href={base + path}>
                {label}
              </a>
            ))}
        </nav>
      </div>
      <div className="mx-auto mt-6 flex max-w-[1100px] justify-between border-t border-[#ddd4be] pt-5 text-xs">
        <span>© Pro Tools Kit</span>
        <a href="#top" className="font-semibold text-green-800">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
