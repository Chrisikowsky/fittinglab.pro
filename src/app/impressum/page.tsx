import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Impressum — fittinglab",
};

export default function ImpressumPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 pt-36 pb-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#3a6297] hover:text-[#253c59]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Zurück zur Startseite
      </Link>

      <h1 className="mt-8 text-3xl font-bold text-[#253c59]">Impressum</h1>
      <p className="mt-2 font-mono text-xs text-[#3a6297]">
        Angaben gemäß § 5 DDG
      </p>

      <div className="mt-10 space-y-8 rounded-3xl border border-[#253c59]/10 bg-white p-8 text-sm leading-relaxed text-[#253c59]/80">
        <section>
          <h2 className="font-semibold text-[#253c59]">Anbieter</h2>
          <p className="mt-1.5">
            fittinglab
            <br />
            Christoph Schulte
            <br />
            Visbystr. 7
            <br />
            23730 Neustadt in Holstein
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-[#253c59]">Kontakt</h2>
          <p className="mt-1.5">
            E-Mail:{" "}
            <a
              href="mailto:info@fittinglab.pro"
              className="font-medium text-[#329ebf] underline-offset-4 hover:underline"
            >
              info@fittinglab.pro
            </a>
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-[#253c59]">Umsatzsteuer-ID</h2>
          <p className="mt-1.5">
            USt-IdNr. gemäß § 27 a UStG: folgt in Kürze
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-[#253c59]">
            Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
          </h2>
          <p className="mt-1.5">
            Christoph Schulte, Visbystr. 7, 23730 Neustadt in Holstein
          </p>
        </section>
      </div>
    </div>
  );
}
