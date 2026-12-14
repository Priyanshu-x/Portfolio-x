import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import ThemedOnee from "@/components/ui/ThemedOnee";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-bg)] text-[var(--color-text)] px-6">
      <div className="max-w-md w-full border border-[var(--color-border)] bg-[var(--color-surface)] rounded-[var(--radius-card)] p-8">
        <ThemedOnee size={82} animation="searching" className="mb-4" />
        <p className="font-mono text-xs text-[var(--color-accent-text)] mb-3">ERR_404</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight mb-3">
          Page not found
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] mb-6 leading-relaxed">
          The requested route <code className="font-mono text-[var(--color-text)]">{location.pathname}</code> does not exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-border-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          <ArrowLeft size={15} />
          <span>Return home</span>
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
