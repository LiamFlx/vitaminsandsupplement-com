import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "VitaminsandSupplement.com";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${APP_NAME} — Calm, label-first guide to vitamins & supplements` },
      {
        name: "description",
        content:
          "A calm, editorial guide to vitamins and supplements. Understand chemical forms, elemental doses, and Supplement Facts labels before choosing a product.",
      },
      { name: "theme-color", content: "#0f3d2e" },
      // Own home-screen identity; the platform injector adds its defaults only when these are absent.
      { name: "apple-mobile-web-app-title", content: "Vitamins" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
    ],
    links: [
      // Google Search needs a crawlable raster icon sized in multiples of 48px; the .ico also
      // answers crawlers that request /favicon.ico directly. SVG stays for modern browsers.
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/icon-192.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <MotionConfig reducedMotion="user">
          <PreviewHostBridge />
          <AuthProvider>
            <Outlet />
          </AuthProvider>
          <Scripts />
          {/* Cookie-free visitor analytics and real-user Core Web Vitals (no-ops outside Vercel) */}
          <Analytics />
          <SpeedInsights />
        </MotionConfig>
      </body>
    </html>
  ),
});
