import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { LAB_PROJECTS, getProjectBySlug } from "@/data/projects";
import { AkuScopeDetailView } from "@/components/AkuScopeDetailView";
import { ProjectWidgetRenderer } from "@/components/InteractivePreviews";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LAB_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Projekt nicht gefunden — fittinglab" };
  }
  if (project.slug === "akuscope") {
    return {
      title:
        "akuscope – Echtzeit-Cockpit & BI für Hörakustikbetriebe mit AkuWin | fittinglab",
      description:
        "Offene Ausproben, Netto-Deckungsbeiträge, Serviceverträge, 3D-Otoplastik-Status und SMS-Kundenfeedback in einem klaren System – direkt auf Basis von AkuWin.",
    };
  }
  return {
    title: `${project.title} — ${project.subtitle} | fittinglab`,
    description: project.shortPitch,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = LAB_PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = LAB_PROJECTS[(currentIdx + 1) % LAB_PROJECTS.length];

  if (project.slug === "akuscope") {
    return <AkuScopeDetailView project={project} nextProject={nextProject} />;
  }

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-6">
        <Link
          href="/#projekte"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#3a6297] transition hover:text-[#253c59]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Alle Projekte</span>
        </Link>

        {/* 1. Hero + Live Preview */}
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-center gap-2.5 font-mono text-xs text-[#3a6297]">
              <span className="font-semibold text-[#329ebf]">{project.index}</span>
              <span>·</span>
              <span>{project.categoryLabel}</span>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#3a6297]">{project.title}</p>
              <h1 className="text-3xl font-bold tracking-tight text-[#253c59] sm:text-5xl lg:leading-[1.08]">
                {project.heroHeadline}{" "}
                <span className="text-brand-arc-light">
                  {project.heroSerifAccent}
                </span>
              </h1>
            </div>

            <p className="text-base leading-relaxed text-[#253c59]/75">
              {project.longDescription}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#253c59]/10 bg-white px-3 py-1 font-mono text-[11px] text-[#3a6297]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {project.externalUrl ? (
                <>
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-icon-gradient px-6 py-3.5 text-xs font-semibold tracking-wide text-white transition-all hover:opacity-95"
                  >
                    <span>{project.externalLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/#kontakt"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#253c59]/15 bg-white px-6 py-3.5 text-xs font-semibold text-[#253c59] transition hover:border-[#329ebf] hover:text-[#329ebf]"
                  >
                    <span>Live-Demo anfragen</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </>
              ) : (
                <Link
                  href="/#kontakt"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-icon-gradient px-6 py-3.5 text-xs font-semibold tracking-wide text-white transition-all hover:opacity-95"
                >
                  <span>{project.externalLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#253c59]/10 bg-white p-3 shadow-[0_18px_44px_-20px_rgba(37,60,89,0.08)]">
              <ProjectWidgetRenderer widget={project.widget} expanded />
            </div>
          </div>
        </div>

        {/* 2. Key Highlights (Hairline Row) */}
        <div className="mt-20 grid gap-8 border-y border-[#253c59]/10 py-12 md:grid-cols-3">
          {project.highlights.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <span className="block font-mono text-2xl font-bold text-[#253c59]">
                {item.metric}
              </span>
              <span className="block text-sm font-semibold text-[#329ebf]">
                {item.label}
              </span>
              <p className="text-sm leading-relaxed text-[#253c59]/70">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* 3. Problem vs. Solution */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#253c59]/10 bg-white p-8 sm:p-10">
            <p className="font-mono text-[11px] tracking-widest text-[#3a6297] uppercase">
              Ausgangslage
            </p>
            <h2 className="mt-3 text-xl font-bold text-[#253c59] sm:text-2xl">
              {project.problemTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#253c59]/75 sm:text-base">
              {project.problemText}
            </p>
          </div>

          <div className="rounded-3xl border border-[#329ebf]/30 bg-[#f4f8fb] p-8 sm:p-10">
            <p className="font-mono text-[11px] tracking-widest text-[#329ebf] uppercase">
              Lösungsansatz
            </p>
            <h2 className="mt-3 text-xl font-bold text-[#253c59] sm:text-2xl">
              {project.solutionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#253c59]/80 sm:text-base">
              {project.solutionText}
            </p>
          </div>
        </div>

        {/* 4. Features */}
        <section className="mt-24">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#3a6297] uppercase">
            Im Detail
          </p>
          <h2 className="mt-2.5 text-2xl font-bold text-[#253c59] sm:text-3xl">
            Wesentliche Bausteine
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {project.features.map((feat, idx) => (
              <div
                key={feat.title}
                className="rounded-3xl border border-[#253c59]/10 bg-white p-7 sm:p-8"
              >
                <span className="font-mono text-xs text-[#329ebf]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#253c59]">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#253c59]/70">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Workflow */}
        <section className="mt-24 border-t border-[#253c59]/10 pt-16">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#3a6297] uppercase">
            Ablauf
          </p>
          <h2 className="mt-2.5 text-2xl font-bold text-[#253c59] sm:text-3xl">
            In drei Schritten im Alltag
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {project.workflow.map((w) => (
              <div key={w.step} className="space-y-2.5">
                <span className="font-mono text-xs font-semibold text-[#329ebf]">
                  {w.step}
                </span>
                <h3 className="text-lg font-bold text-[#253c59]">{w.title}</h3>
                <p className="text-sm leading-relaxed text-[#253c59]/70">
                  {w.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Next Project Link */}
        <div className="mt-24 border-t border-[#253c59]/10 pt-12">
          <Link
            href={`/projekte/${nextProject.slug}`}
            className="group flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#253c59]/10 bg-white p-8 transition hover:border-[#329ebf]/50 sm:flex-row sm:items-center"
          >
            <div>
              <span className="font-mono text-[11px] tracking-widest text-[#3a6297] uppercase">
                Nächstes Projekt ({nextProject.index})
              </span>
              <h3 className="mt-1.5 text-xl font-bold text-[#253c59] sm:text-2xl">
                {nextProject.title}{" "}
                <span className="text-brand-arc-light">
                  — {nextProject.subtitle}
                </span>
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#253c59] transition group-hover:text-[#329ebf]">
              <span>Ansehen</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
