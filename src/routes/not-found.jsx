import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="relative min-h-[70vh] grid place-items-center px-4 overflow-hidden">
      <div className="absolute inset-0 grid-bg grid-fade opacity-60" />
      <div className="absolute inset-0 gradient-radial opacity-30" />
      <div className="relative text-center max-w-md">
        <h1 className="font-display text-[10rem] leading-none font-bold gradient-text">404</h1>
        <h2 className="mt-2 text-2xl font-semibold">Page not found</h2>
        <p className="mt-3 text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="mt-8 inline-flex h-11 items-center rounded-lg gradient-primary px-6 text-sm font-medium text-primary-foreground glow-hover">Take me home</Link>
      </div>
    </div>
  );
}
