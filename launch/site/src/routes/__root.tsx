import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import siteCss from "../site.css?url";
import { reportHiggsfieldError } from "../lib/higgsfield-error-reporting";
import { SITE_URL } from "../content";
// Page metadata (browser <title>/favicon + social og: tags) committed into the
// repo and read at BUILD time, with no runtime fetch.
import appMetaJson from "../app-meta.json";

declare const __HF_DESIGN_INSPECTOR__: boolean;

const DEFAULT_TITLE = "שיר לרגע";
const DEFAULT_DESCRIPTION = "שיר אישי שנכתב מהסיפור שלכם.";
const TAB_TAGLINE = "שיר אישי שנכתב מהסיפור שלכם";
const BRAND_CREAM = "#F6F1EA";

type AppMeta = {
  og_title?: string | null;
  og_description?: string | null;
  og_image_url?: string | null;
  favicon_url?: string | null;
  og_video_url?: string | null;
};

const appMeta = appMetaJson as AppMeta;

// favicon/og images that live in THIS site's own public folder are kept
// root-relative, so a stale absolute higgsfield-app host copied from another
// app never leaks in. External URLs (the CDN-hosted social card) stay absolute,
// which link-preview scrapers such as WhatsApp and Facebook require.
const APP_HOST_ZONES = ["higgsfield.app", "higgsfield-dev.app"];

function toOwnAssetUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value.startsWith("/")) return value;
  try {
    const u = new URL(value);
    const isAppHost = APP_HOST_ZONES.some(
      (zone) => u.hostname === zone || u.hostname.endsWith(`.${zone}`),
    );
    if (isAppHost) return u.pathname + u.search;
    return value;
  } catch {
    return value;
  }
}

function buildHead(meta: AppMeta) {
  const ogTitle = meta.og_title ?? DEFAULT_TITLE;
  const title = `${ogTitle} | ${TAB_TAGLINE}`;
  const description = meta.og_description ?? DEFAULT_DESCRIPTION;
  const ogImage = toOwnAssetUrl(meta.og_image_url);
  const favicon = toOwnAssetUrl(meta.favicon_url);
  const ogVideo = toOwnAssetUrl(meta.og_video_url);

  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: BRAND_CREAM },
      { name: "color-scheme", content: "light only" },
      { name: "format-detection", content: "telephone=no" },
      { property: "og:site_name", content: DEFAULT_TITLE },
      { property: "og:locale", content: "he_IL" },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { name: "twitter:card", content: ogImage ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: ogTitle },
      { name: "twitter:description", content: description },
      ...(ogImage
        ? [
            { property: "og:image", content: ogImage },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:alt", content: "שיר לרגע: שיר אישי שנכתב מהסיפור שלכם" },
            { name: "twitter:image", content: ogImage },
          ]
        : []),
      ...(ogVideo ? [{ property: "og:video", content: ogVideo }] : []),
    ],
    links: [
      {
        rel: "preload",
        href: "/fonts/rubik-hebrew.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      },
      { rel: "stylesheet", href: siteCss },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      ...(favicon ? [{ rel: "icon", href: favicon, type: "image/png", sizes: "32x32" }] : []),
      { rel: "icon", href: "/favicon-16.png", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "canonical", href: `${SITE_URL}/` },
    ],
  };
}

function NotFoundComponent() {
  return (
    <main className="sys-page">
      <p className="sys-code">404</p>
      <h1 className="sys-title">העמוד הזה לא נמצא</h1>
      <p className="sys-text">אולי הקישור השתנה. אפשר לחזור לעמוד הבית.</p>
      <a href="/" className="sys-link">
        לעמוד הבית
      </a>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportHiggsfieldError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="sys-page">
      <h1 className="sys-title">משהו השתבש בטעינת העמוד</h1>
      <p className="sys-text">אפשר לנסות לרענן, או לחזור לעמוד הבית.</p>
      <div className="sys-actions">
        <button
          type="button"
          className="sys-link"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          לנסות שוב
        </button>
        <a href="/" className="sys-link sys-link--quiet">
          לעמוד הבית
        </a>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => buildHead(appMeta),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="he" dir="rtl" style={{ colorScheme: "light" }}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (!__HF_DESIGN_INSPECTOR__) {
      return;
    }

    void import("../module/design-inspector/runtime")
      .then(({ installHiggsfieldDesignInspector }) => {
        installHiggsfieldDesignInspector();
      })
      .catch((error) => {
        reportHiggsfieldError(
          error instanceof Error ? error : new Error("Failed to load design inspector"),
          {
            boundary: "higgsfield_design_inspector_import",
          },
        );
      });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
