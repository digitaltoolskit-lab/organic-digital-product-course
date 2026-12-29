import type { Plugin } from "vite";
import { homepageLinks, renderDocument, routes } from "./render.tsx";

// Keep the article bodies and server renderer out of the landing page JS.
export default function staticPages(): Plugin {
  let base: string;
  let canonical: string;
  let publicBuild: boolean;
  const paths = ["", ...routes];
  const absolute = () => canonical.startsWith("https://");
  const sitemap = () =>
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((path) => "<url><loc>" + canonical + path + "</loc></url>").join("\n") +
    "\n</urlset>\n";
  const robots = () =>
    !publicBuild
      ? "User-agent: *\nDisallow: /\n"
      : "User-agent: *\nAllow: /\nDisallow: " +
        base +
        "api/\n" +
        (absolute() ? "Sitemap: " + canonical + "sitemap.xml\n" : "");

  return {
    name: "pro-tools-kit-pages",
    enforce: "post",
    configResolved(config) {
      base = config.base;
      publicBuild = config.mode === "production";
      // SITE_URL is the public origin only. Vite supplies the project path.
      const origin =
        process.env.SITE_URL ||
        (process.env.GITHUB_PAGES === "true" ? "https://digitaltoolskit-lab.github.io" : "");
      if (
        origin &&
        (!origin.startsWith("https://") || new URL(origin).origin !== origin.replace(/\/$/, ""))
      )
        throw new Error("SITE_URL must be a public HTTPS origin without a path");
      canonical = origin ? new URL(base, origin).href : base;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        if (!url.startsWith(base)) return next();
        const path = url.slice(base.length).replace(/\/$/, "");
        res.setHeader("X-Robots-Tag", "noindex");
        if (path === "robots.txt") {
          res.setHeader("Content-Type", "text/plain");
          return res.end(robots());
        }
        if (!routes.includes(path)) return next();
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(renderDocument(path, base, base, base + "src/index.css?direct"));
      });
    },
    configurePreviewServer(server) {
      // Resolve the clean links before Vite's SPA fallback, including /blog.
      server.middlewares.use((req, _res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        const path = url.slice(base.length).replace(/\/$/, "");
        if (url.startsWith(base) && (routes.includes(path) || path === "checkout"))
          req.url = base + path + ".html";
        next();
      });
    },
    transformIndexHtml(html) {
      return html.replace(
        '<div id="root"></div>',
        '<div id="root">' + homepageLinks(base) + "</div>",
      );
    },
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const home = bundle["index.html"];
        if (!home || home.type !== "asset") throw new Error("Missing homepage");
        const html = String(home.source);
        const css = html.match(/<link rel="stylesheet"[^>]+href="([^"]+\.css)"/)?.[1];
        if (!css) throw new Error("Missing homepage stylesheet");
        const emit = (fileName: string, source: string) =>
          this.emitFile({ type: "asset", fileName, source });
        const noIndex = '<meta name="robots" content="noindex, nofollow">';
        home.source = html.replace(
          "</head>",
          (publicBuild ? "" : noIndex) + '<link rel="canonical" href="' + canonical + '"></head>',
        );
        emit(
          "checkout.html",
          html
            .replace("</head>", noIndex + "</head>")
            .replace(/<title>.*?<\/title>/, "<title>Checkout | Pro Tools Kit</title>"),
        );
        for (const path of routes) {
          const source = renderDocument(path, base, canonical, css);
          emit(
            path + ".html",
            publicBuild ? source : source.replace("</head>", noIndex + "</head>"),
          );
        }
        emit("robots.txt", robots());
        if (publicBuild && absolute()) emit("sitemap.xml", sitemap());
      },
    },
  };
}
