import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Datenschutz — fittinglab",
};

export default function DatenschutzPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 pt-36 pb-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#3a6297] hover:text-[#253c59]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Zurück zur Startseite
      </Link>

      <h1 className="mt-8 text-3xl font-bold text-[#253c59]">
        Datenschutzerklärung
      </h1>
      <p className="mt-2 font-mono text-xs text-[#3a6297]">
        Statische Informationsseite ohne Tracking-Cookies
      </p>

      <div className="mt-10 space-y-8 rounded-3xl border border-[#253c59]/10 bg-white p-8 text-sm leading-relaxed text-[#253c59]/80">
        <section>
          <h2 className="font-semibold text-[#253c59]">
            1. Verantwortliche Stelle &amp; Überblick
          </h2>
          <p className="mt-1.5">
            Verantwortlich für die Datenverarbeitung auf dieser Website ist:
            <br />
            <strong>fittinglab – Christoph Schulte</strong>, Visbystr. 7, 23730
            Neustadt in Holstein, E-Mail:{" "}
            <a
              href="mailto:info@fittinglab.pro"
              className="font-medium text-[#329ebf] underline-offset-4 hover:underline"
            >
              info@fittinglab.pro
            </a>
            .
          </p>
          <p className="mt-2">
            Diese Website dient der Vorstellung unserer Projekte. Es werden
            keine Werbe-Tracker, keine externen Schrift-Nachlader und keine
            Tracking- oder Analyse-Cookies eingesetzt.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-[#253c59]">
            2. Hosting &amp; Auslieferung über Cloudflare
          </h2>
          <p className="mt-1.5">
            Diese statische Website wird über die Plattform{" "}
            <strong>Cloudflare Workers</strong> (Cloudflare Inc., 101 Townsend
            St, San Francisco, CA 94107, USA / Cloudflare Germany GmbH, Rosental
            7, 80331 München) ausgeliefert. Beim Aufruf der Seiten werden
            technisch erforderliche Verbindungsdaten (z. B. IP-Adresse,
            Zeitstempel, abgerufene URL, Browsertyp und Betriebssystem) in
            Server-Logfiles verarbeitet, um eine sichere, schnelle und
            störungsfreie Bereitstellung (inkl. Abwehr von Angriffen) zu
            gewährleisten.
          </p>
          <p className="mt-2">
            Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren
            und performanten Betrieb gemäß Art. 6 Abs. 1 lit. f DSGVO.
            Cloudflare ist unter dem EU-U.S. Data Privacy Framework zertifiziert
            und stützt Datenübermittlungen ergänzend auf EU-Standardvertragsklauseln.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-[#253c59]">
            3. Kontaktaufnahme per E-Mail
          </h2>
          <p className="mt-1.5">
            Wenn du über das Formular oder direkt an{" "}
            <a
              href="mailto:info@fittinglab.pro"
              className="font-medium text-[#329ebf] underline-offset-4 hover:underline"
            >
              info@fittinglab.pro
            </a>{" "}
            Kontakt aufnimmst, öffnet sich dein lokales E-Mail-Programm – auf
            dem Webserver selbst werden dabei keine Formulardaten gespeichert.
            Deine per E-Mail übermittelten Angaben werden ausschließlich zur
            Bearbeitung deiner Anfrage verwendet (Art. 6 Abs. 1 lit. b bzw.
            lit. f DSGVO).
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-[#253c59]">4. Deine Rechte</h2>
          <p className="mt-1.5">
            Du hast jederzeit das Recht auf Auskunft über die zu deiner Person
            gespeicherten Daten sowie auf Berichtigung, Löschung, Einschränkung
            der Verarbeitung und Datenübertragbarkeit gemäß DSGVO. Zudem besteht
            ein Beschwerderecht bei der zuständigen Datenschutz-Aufsichtsbehörde.
          </p>
        </section>
      </div>
    </div>
  );
}
