import { createFileRoute } from "@tanstack/react-router";

/** Every public page. Add new pages here. */
const PAGES = [
  { path: "/", priority: "1.0" },
  { path: "/bar-mitzva", priority: "0.8" },
  { path: "/saba-savta", priority: "0.8" },
  { path: "/hatuna", priority: "0.8" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const today = new Date().toISOString().split("T")[0];
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...PAGES.flatMap(({ path, priority }) => [
            "  <url>",
            `    <loc>${origin}${path}</loc>`,
            `    <lastmod>${today}</lastmod>`,
            "    <changefreq>weekly</changefreq>",
            `    <priority>${priority}</priority>`,
            "  </url>",
          ]),
          "</urlset>",
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
