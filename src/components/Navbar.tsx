"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X, ArrowUp } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { LAB_PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Projekte", href: "/#projekte" },
  { label: "akuscope", href: "/projekte/akuscope" },
  { label: "Soundgrid Pro", href: "/projekte/soundgrid-pro" },
  { label: "Über uns", href: "/#ueber-uns" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);
  const pathname = usePathname();
  const mobileOpen = openOnPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowTop(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled ? "minimal-nav py-3.5" : "bg-transparent py-6"
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6">
          <Link href="/" className="flex items-center">
            <BrandLogo variant="light" className="h-7 sm:h-8" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "text-sm transition-colors",
                    active
                      ? "font-semibold text-[#253c59]"
                      : "font-medium text-[#253c59]/65 hover:text-[#253c59]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#kontakt"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-icon-gradient px-5 py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition-all hover:opacity-95"
            >
              <span>Kontakt</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() =>
                setOpenOnPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-label="Menü öffnen oder schließen"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#253c59]/12 bg-white text-[#253c59] md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Minimalist Light Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#fbfcfd] px-6 pt-24 pb-10 md:hidden"
          >
            <div className="space-y-8">
              <div className="flex flex-col divide-y divide-[#253c59]/10">
                <Link
                  href="/"
                  onClick={() => setOpenOnPath(null)}
                  className="py-4 text-xl font-semibold text-[#253c59]"
                >
                  Startseite
                </Link>
                <Link
                  href="/#projekte"
                  onClick={() => setOpenOnPath(null)}
                  className="py-4 text-xl font-semibold text-[#253c59]"
                >
                  Projekte
                </Link>
                <Link
                  href="/#ueber-uns"
                  onClick={() => setOpenOnPath(null)}
                  className="py-4 text-xl font-semibold text-[#253c59]"
                >
                  Christoph Schulte
                </Link>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-[11px] tracking-widest text-[#3a6297] uppercase">
                  Projektseiten
                </p>
                <div className="grid gap-2">
                  {LAB_PROJECTS.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projekte/${project.slug}`}
                      onClick={() => setOpenOnPath(null)}
                      className="flex items-center justify-between rounded-2xl border border-[#253c59]/10 bg-white px-4 py-3.5"
                    >
                      <div>
                        <span className="font-mono text-[10px] text-[#329ebf]">
                          {project.index}
                        </span>
                        <p className="text-sm font-semibold text-[#253c59]">
                          {project.title}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#3a6297]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/#kontakt"
              onClick={() => setOpenOnPath(null)}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-brand-icon-gradient py-3.5 text-sm font-semibold text-white"
            >
              Kontakt aufnehmen <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Nach oben scrollen"
            className="fixed right-6 bottom-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[#253c59]/12 bg-white text-[#253c59] shadow-sm transition hover:border-[#329ebf] hover:text-[#329ebf] cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
