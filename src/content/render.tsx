import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import FooterSection from "../app/components/FooterSection.tsx";
import { posts, topics, support, pages, type Slug } from "./catalog.ts";
import { guides } from "./guides.ts";
import { info } from "./pages.ts";

type Article = (typeof posts)[number];
type PageKey = keyof typeof pages;
type Props = { base: string };
type ArticleProps = Props & { post: Article };
const heading = "font-extrabold leading-[1.14] tracking-[-.035em] text-[#12300a]";
const eyebrow = "font-bold text-[.73rem] uppercase tracking-[.12em] text-green-800";
const wrap = "mx-auto w-full max-w-[1152px] px-4 sm:px-7";
const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-green-800 px-5 py-2.5 text-[.88rem] font-semibold text-white transition hover:bg-green-900";
const bySlug = (slug: Slug) => posts.find((p) => p.slug === slug)!;
const articlePath = (post: Article) => "blog/" + post.slug;

function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}

function Header({ base, current }: Props & { current: string }) {
  return (
    <header className="border-b border-green-950/10 bg-white">
      <a className="sr-only focus:not-sr-only" href="#content">
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className={
          wrap +
          " flex min-h-[72px] flex-wrap items-center gap-x-5 gap-y-1 py-2 sm:min-h-[84px] sm:gap-x-8"
        }
      >
        <a href={base} className="mr-auto">
          <img
            src={base + "pro-tools-kit.png"}
            alt="Pro Tools Kit home"
            className="w-[102px] sm:w-36"
            width="144"
            height="50"
          />
        </a>
        {["blog", "about-us", "contact-us"].map((link, i) => (
          <a
            key={link}
            aria-current={current === link ? "page" : undefined}
            href={base + link}
            className={
              "py-3 text-[.88rem] font-semibold text-navy hover:text-green-800 aria-[current]:text-green-800 " +
              (i ? "hidden sm:block" : "")
            }
          >
            {["Blog", "About", "Contact"][i]}
          </a>
        ))}
        <a
          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-green-800 px-3 text-[.8rem] font-semibold text-white hover:bg-green-900 sm:px-5 sm:py-3"
          href={base + "#bundle"}
        >
          View bundle <Arrow />
        </a>
      </nav>
    </header>
  );
}

function Cover({ base, post, large = false }: ArticleProps & { large?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={
        "journal-art relative isolate flex items-center justify-center overflow-hidden " +
        (large ? "aspect-[1.55] rounded-[22px] md:aspect-[1.35]" : "aspect-[1.95]")
      }
      style={{ backgroundColor: post.tint }}
    >
      <img
        src={base + post.cover + "/en-1-540.webp"}
        width="540"
        height="764"
        loading={large ? "eager" : "lazy"}
        alt=""
        className="z-10 -mr-[5%] h-[78%] w-auto -rotate-6 rounded-[4%] shadow-[3px_2px_0_white,5px_3px_0_#64748b,0_15px_28px_-8px_#18203c77] motion-safe:transition-transform motion-safe:duration-500 group-hover:-translate-y-1 group-hover:-rotate-3"
      />
      <div className="flex w-[40%] rotate-3 flex-col gap-[1.5cqw] rounded-[3cqw] border border-white bg-white/90 py-[3.6cqw] pr-[1cqw] pl-[8cqw] text-[2.85cqw] font-semibold text-navy shadow-[0_12px_36px_-14px_#0b152445]">
        {post.steps.map((step) => (
          <span key={step} className="flex items-center gap-[1.2cqw]">
            <svg width="16" height="16" className="size-[4cqw] shrink-0" viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="10" fill="#ddf6e2" />
              <path d="m5.5 10 3 3 6-6" stroke="#167437" strokeWidth="2" fill="none" />
            </svg>
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}

function Meta({ post }: { post: Article }) {
  const guide = guides[post.slug];
  const words = [guide.intro, ...guide.sections.flat(), guide.exercise]
    .join(" ")
    .split(/\s+/).length;
  return (
    <div className="flex items-center gap-3">
      <span className={eyebrow}>{post.category}</span>
      <span className="size-1 rounded-full bg-slate-300" />
      <span className="text-[.8rem] font-medium text-slate-600">
        {Math.ceil(words / 200)} min read
      </span>
    </div>
  );
}

function Card({ base, post }: ArticleProps) {
  return (
    <article className="overflow-hidden rounded-[22px] border border-[#e1e8df] bg-white shadow-[0_10px_35px_-24px_#152c1744] motion-safe:transition hover:shadow-lg motion-safe:hover:-translate-y-1">
      <a
        href={base + articlePath(post)}
        className="group flex h-full flex-col focus-visible:outline-offset-[-4px]"
      >
        <Cover base={base} post={post} />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <Meta post={post} />
          <h3 className="mt-3 text-[1.25rem] font-bold leading-[1.28] tracking-tight text-navy group-hover:text-green-800">
            {post.title}
          </h3>
          <p className="mt-3 mb-5 font-inter text-[.96rem] text-slate-600">{post.summary}</p>
          <span className="mt-auto inline-flex items-center gap-2 text-[.9rem] font-bold text-green-800">
            Read guide <Arrow />
          </span>
        </div>
      </a>
    </article>
  );
}

function Blog({ base }: Props) {
  const first = posts[0];
  return (
    <>
      <div className="journal-hero pt-10 pb-9 sm:pt-14 sm:pb-12">
        <div className={wrap}>
          <div className="mx-auto mb-8 max-w-[940px] text-center sm:mb-11">
            <span className={eyebrow}>Pro Tools Kit Blog</span>
            <h1 className={heading + " mt-3"}>
              Sell digital products{" "}
              <em className="block font-display font-extrabold text-green-700 lg:inline">organically</em>
            </h1>
            <p className="mx-auto mt-4 max-w-[56ch] text-[1.03rem] text-[#486044]">
              Ten practical guides for Indian creators. Pick an idea, build a useful download and
              show it to the people who need it.
            </p>
          </div>
          <article>
            <a
              href={base + articlePath(first)}
              className="group grid items-center gap-5 rounded-[28px] border border-green-900/10 bg-white p-3 shadow-[0_20px_52px_-29px_#12300a44] sm:p-4 md:grid-cols-2 md:gap-8 lg:gap-12"
            >
              <Cover base={base} post={first} large />
              <div className="px-3 pb-4 md:py-4 md:pr-6 md:pl-0">
                <Meta post={first} />
                <h2 className={heading + " mt-4"}>{first.title}</h2>
                <p className="mt-4 max-w-[46ch] font-inter text-[1rem] text-slate-600">
                  {first.summary}
                </p>
                <span className={button + " mt-6 group-hover:bg-green-900"}>
                  Read the guide <Arrow />
                </span>
              </div>
            </a>
          </article>
        </div>
      </div>
      <div className={wrap + " pb-16"}>
        <nav aria-label="Jump to a topic" className="mt-8 flex flex-wrap gap-2">
          {Object.entries(topics).map(([id, topic]) => (
            <a
              href={"#" + id}
              key={id}
              className="rounded-full border border-green-900/20 px-4 py-2.5 text-[.85rem] font-semibold text-green-900 hover:bg-green-50"
            >
              {topic} ↓
            </a>
          ))}
        </nav>
        {Object.entries(topics).map(([id, topic], i) => (
          <section key={id} id={id} className="scroll-mt-4 pt-10 sm:pt-14">
            <h2 className={heading + " mb-6 flex items-center gap-3"}>
              <span aria-hidden="true" className="font-display text-[.82em] text-green-700 italic">
                0{i + 1}
              </span>
              {topic}
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {posts
                .slice(1)
                .filter((p) => p.topic === id)
                .map((post) => (
                  <Card key={post.slug} base={base} post={post} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

function ContactLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      <a className={button + " break-all"} href={"mailto:" + support.email}>
        {support.email} <Arrow />
      </a>
      <a
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-green-800 bg-white px-4 py-2 text-[.86rem] font-semibold text-green-900 hover:bg-green-50"
        href={support.whatsapp}
      >
        WhatsApp {support.phone} ↗
      </a>
    </div>
  );
}

function Reading({ base, slug }: { base: string; slug: PageKey | Slug }) {
  const page = Object.hasOwn(pages, slug) ? (slug as PageKey) : null;
  const post = page ? null : bySlug(slug as Slug);
  const guide = post ? guides[post.slug] : null;
  const details = page ? info[page] : null;
  const title = post?.title ?? pages[page!];
  const sections = guide?.sections ?? details!.sections;
  return (
    <>
      <div className="journal-hero border-b border-green-900/10 py-9 sm:py-14">
        <div
          className={wrap + " grid items-center gap-6 " + (post ? "md:grid-cols-[1.4fr_1fr]" : "")}
        >
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-[.86rem] font-semibold text-green-900"
            >
              <a className="hover:underline" href={base}>
                Home
              </a>{" "}
              /
              {post ? (
                <a className="hover:underline" href={base + "blog"}>
                  Blog
                </a>
              ) : (
                <span>
                  {page === "about-us" || page === "contact-us" ? "Pro Tools Kit" : "Policies"}
                </span>
              )}
            </nav>
            {post && <Meta post={post} />}
            <h1 className={heading + " mt-3 max-w-[26ch]"}>{title}</h1>
            <p className="mt-4 max-w-[65ch] font-inter text-[1.07rem] text-[#3b5536]">
              {post?.summary ?? details!.summary}
            </p>
            {post ? (
              <p className="mt-5 text-[.86rem] font-semibold text-green-900">By Pro Tools Kit</p>
            ) : page === "contact-us" ? (
              <div className="mt-6">
                <ContactLinks />
              </div>
            ) : null}
          </div>
          {post && <Cover base={base} post={post} large />}
        </div>
      </div>
      <div
        className={
          wrap +
          " grid items-start gap-8 py-10 lg:grid-cols-[250px_minmax(0,720px)] lg:gap-16 lg:py-16"
        }
      >
        <nav
          aria-label="On this page"
          className="rounded-2xl border border-green-900/10 bg-[#f7faf5] p-5 lg:sticky lg:top-6"
        >
          <div className={eyebrow}>On this page</div>
          {sections.map(([label], i) => (
            <a
              key={label}
              href={"#part-" + (i + 1)}
              className="mt-3 block py-1 text-[.9rem] font-medium leading-snug text-slate-700 hover:text-green-800 hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
        <article className="journal-text min-w-0 text-slate-700">
          {guide && (
            <p className="mb-9 font-inter text-[1.18rem] font-medium text-navy">{guide.intro}</p>
          )}
          {sections.map(([label, ...paragraphs], i) => (
            <section id={"part-" + (i + 1)} key={label} className="mb-9 scroll-mt-6">
              <h2 className={"mb-4 " + heading}>{label}</h2>
              {paragraphs.map((paragraph) =>
                paragraph.startsWith("“") && paragraph.endsWith("”") ? (
                  <blockquote
                    key={paragraph}
                    className="my-4 rounded-r-xl border-l-4 border-green-600 bg-green-50 px-5 py-4 font-medium text-green-950"
                  >
                    <p>{paragraph}</p>
                  </blockquote>
                ) : (
                  <p key={paragraph} className="mt-4 font-inter text-[1.045rem]">
                    {paragraph}
                  </p>
                ),
              )}
            </section>
          ))}
          <aside className="rounded-2xl border border-green-900/10 bg-[#eff9e9] p-5 sm:p-7">
            {guide ? (
              <>
                <strong className={eyebrow}>Try it today</strong>
                <p className="mt-2 mb-4 font-medium text-green-950">{guide.exercise}</p>
                <a
                  href={base + "#bundle"}
                  className="font-bold text-green-800 underline underline-offset-4"
                >
                  Preview the e-book bundle →
                </a>
              </>
            ) : (
              <>
                <strong className="mb-4 block text-lg text-green-950">
                  {page === "contact-us" ? "More help" : "Have a question?"}
                </strong>
                {page !== "contact-us" && <ContactLinks />}
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                  {details!.links.map((path) => (
                    <a
                      key={path}
                      className="text-[.9rem] font-semibold text-green-800 underline underline-offset-4"
                      href={base + path}
                    >
                      {path === "blog" ? "Blog" : pages[path]}
                    </a>
                  ))}
                </div>
              </>
            )}
          </aside>
        </article>
      </div>
      {guide && (
        <section className={wrap + " pb-14"}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-8">
            <h2 className={heading}>Keep reading</h2>
            <a href={base + "blog"} className="font-semibold text-green-800 hover:underline">
              All guides →
            </a>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {guide.related.map((id) => (
              <Card key={id} post={bySlug(id)} base={base} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export const routes = ["blog", ...Object.keys(pages), ...posts.map(articlePath)];

export function homepageLinks(base: string) {
  return renderToStaticMarkup(
    <noscript>
      <h1>Digital Product Selling Master Guide</h1>
      <p>Explore 20 e-books, 30 bonuses and free guides to selling digital products organically.</p>
      <FooterSection base={base} />
    </noscript>,
  );
}

export function renderDocument(path: string, base: string, canonicalBase: string, styles: string) {
  const post = posts.find((item) => articlePath(item) === path);
  const blog = path === "blog";
  const page = path as PageKey;
  const title = blog ? "Digital Product Blog" : (post?.title ?? pages[page]);
  const description = blog
    ? "Read 10 free Pro Tools Kit guides on creating e-books, pricing templates, organic marketing, buyer conversations and digital delivery."
    : (post?.summary ?? info[page].summary);
  const url = canonicalBase + path;
  const image = canonicalBase + (post ? post.cover + "/en-1-1440.webp" : "pro-tools-kit.png");
  const organization = { "@type": "Organization", name: "Pro Tools Kit", url: canonicalBase };
  const crumbs = [
    ["Home", canonicalBase],
    ...(post ? [["Blog", canonicalBase + "blog"]] : []),
    [title, url],
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": post
          ? "BlogPosting"
          : blog
            ? "Blog"
            : page === "about-us"
              ? "AboutPage"
              : page === "contact-us"
                ? "ContactPage"
                : "WebPage",
        name: title,
        description,
        url,
        inLanguage: "en-IN",
        publisher: organization,
        ...(post
          ? {
              headline: title,
              author: organization,
              image,
              articleSection: post.category,
              mainEntityOfPage: url,
            }
          : {}),
        ...(blog
          ? {
              blogPost: posts.map((p) => ({
                "@type": "BlogPosting",
                headline: p.title,
                url: canonicalBase + articlePath(p),
              })),
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([name, item], i) => ({
          "@type": "ListItem",
          name,
          item,
          position: i + 1,
        })),
      },
    ],
  };
  const fullTitle = title + " | Pro Tools Kit";
  const markup = renderToStaticMarkup(
    <html lang="en-IN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <link rel="icon" href={base + "favicon.png"} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content={post ? "article" : "website"} />
        <meta property="og:site_name" content="Pro Tools Kit" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary" />
        <link rel="stylesheet" href={styles} />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Playfair+Display:ital,wght@1,800&amp;family=Poppins:wght@400;500;600;700;800&amp;display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      </head>
      <body id="top">
        <Header base={base} current={post ? "blog" : path} />
        <main id="content" className="journal">
          {blog ? <Blog base={base} /> : <Reading base={base} slug={post?.slug ?? page} />}
        </main>
        <FooterSection base={base} />
      </body>
    </html>,
  );
  return "<!doctype html>\n" + markup;
}
