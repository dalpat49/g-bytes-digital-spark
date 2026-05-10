import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navbar } from "./navbar.jsx";
import { Footer } from "./footer.jsx";
import { ScrollProgress, CursorGlow, PageLoader, useReveal } from "./effects.jsx";
import { ThemeProvider } from "./theme.jsx";

function Inner() {
  useReveal();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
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

export default function Layout() {
  return (
    <ThemeProvider>
      <Inner />
    </ThemeProvider>
  );
}
