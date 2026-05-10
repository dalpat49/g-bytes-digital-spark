import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, ScrollRestoration,
} from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ScrollProgress, CursorGlow, PageLoader, useReveal } from "@/components/site/effects";
import { ThemeProvider } from "@/components/site/theme";

function NotFoundComponent() {
  return (
    <div className="relative min-h-screen grid place-items-center px-4 overflow-hidden">
      <div className="absolute inset-0 grid-bg grid-fade opacity-60" />
      <div className="absolute inset-0 gradient-radial opacity-30" />
      <div className="relative text-center max-w-md">
        <h1 className="font-display text-[10rem] leading-none font-bold gradient-text">404</h1>
        <h2 className="mt-2 text-2xl font-semibold">Lost in the matrix</h2>
        <p className="mt-3 text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="mt-8 inline-flex h-11 items-center rounded-lg gradient-primary px-6 text-sm font-medium text-primary-foreground glow-hover">
          Take me home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="grid min-h-screen place-items-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 h-10 rounded-lg gradient-primary px-5 text-sm font-medium text-primary-foreground"
        >Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "G-Bytes — Building Powerful Digital Solutions" },
      { name: "description", content: "G-Bytes is an IT services & software development studio crafting web, mobile, AI, SaaS and cloud products from Rajasthan, India." },
      { property: "og:title", content: "G-Bytes — Building Powerful Digital Solutions" },
      { property: "og:description", content: "Web, mobile, AI, SaaS, ERP and cloud products engineered for ambitious teams." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Layout() {
  useReveal();
  return (
    <>
      <PageLoader />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="relative pt-24">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Layout />
        <ScrollRestoration />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
