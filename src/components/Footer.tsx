import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { LAB_PROJECTS } from "@/data/projects";

export function Footer() {
  const softwareProjects = LAB_PROJECTS.filter((p) => p.category === "software");
  const conceptProjects = LAB_PROJECTS.filter((p) => p.category === "konzept");

  return (
    <footer className="border-t border-[#253c59]/10 bg-white py-16 text-slate-500">
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="grid gap-10 pb-14 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div>
              <BrandLogo variant="light" className="h-7" />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#253c59]/70">
              Ideenschmiede für inhabergeführte Hörakustiker. Software-Projekte
              und Praxis-Konzepte aus echtem Ladenalltag.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="font-mono text-[11px] tracking-widest text-[#3a6297] uppercase">
              Software
            </h3>
            <ul className="space-y-2 text-sm">
              {softwareProjects.map((proj) => (
                <li key={proj.slug}>
                  <Link
                    href={`/projekte/${proj.slug}`}
                    className="text-[#253c59]/75 transition hover:text-[#329ebf]"
                  >
                    {proj.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="font-mono text-[11px] tracking-widest text-[#3a6297] uppercase">
              Konzepte
            </h3>
            <ul className="space-y-2 text-sm">
              {conceptProjects.map((proj) => (
                <li key={proj.slug}>
                  <Link
                    href={`/projekte/${proj.slug}`}
                    className="text-[#253c59]/75 transition hover:text-[#329ebf]"
                  >
                    {proj.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="font-mono text-[11px] tracking-widest text-[#3a6297] uppercase">
              Rechtliches
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#ueber-uns" className="text-[#253c59]/75 transition hover:text-[#253c59]">
                  Über uns
                </Link>
              </li>
              <li>
                <Link href="/#kontakt" className="text-[#253c59]/75 transition hover:text-[#253c59]">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link href="/impressum" className="text-[#253c59]/75 transition hover:text-[#253c59]">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="text-[#253c59]/75 transition hover:text-[#253c59]">
                  Datenschutz
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#253c59]/8 pt-8 text-xs text-[#253c59]/50 sm:flex-row">
          <p>© {new Date().getFullYear()} fittinglab · Christoph Schulte</p>
          <p className="font-mono text-[11px]">AUS DER PRAXIS · FÜR DIE PRAXIS</p>
        </div>
      </div>
    </footer>
  );
}
