import PageHeading from "@/components/common/page-heading";

import type { Metadata } from "next";
import { metaImpressum } from "@/lib/metadata";
export const metadata: Metadata = metaImpressum();

export default function ImpressumPage() {
  const AGENCY = "Vaša web agencija d.o.o."; // pravni naziv (primjer)
  const LEGAL_ID = "ID broj kompanije: 12345678 | Porezni broj: 109876543"; // prilagodi ili ukloni
  const CONTACT_EMAIL = "office@vasadomena.com";
  const PHONE = "+00 000 000 000"; // prilagodi
  const ADDRESS = "Ulica i broj, Grad, Država"; // prilagodi
  const RESPONSIBLE_PERSON = "Ime Prezime, direktor"; // odgovorno lice
  const HOSTING = "Naziv hosting provajdera, država"; // opcionalno
  const LAST_UPDATED = "30.09.2025";

  return (
    <section className="mb-[80px]">
      <PageHeading title="Impressum" showHomeLink showContactLink />
      <div className="prose-lg lg:prose-xl prose prose-neutral container mx-auto max-w-3xl px-6 py-12">
        <p className="text-sm text-neutral-500">
          Posljednje ažuriranje: {LAST_UPDATED}
        </p>

        <h2>Pravni podaci</h2>
        <p>
          <strong>{AGENCY}</strong>
          <br />
          {LEGAL_ID}
          <br />
          {ADDRESS}
        </p>

        <h2>Kontakt</h2>
        <p>
          Telefon: {PHONE}
          <br />
          Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>

        <h2>Odgovorno lice</h2>
        <p>{RESPONSIBLE_PERSON}</p>

        <h2>Djelatnost</h2>
        <p>
          Dizajn i razvoj web stranica, dorada i redizajn postojećih rješenja,
          integracija sa sistemima trećih strana te povezane konsultantske
          usluge u oblasti web razvoja i digitalne komunikacije.
        </p>

        <h2>Hosting</h2>
        <p>{HOSTING}</p>

        <h2>Napomena</h2>
        <p>
          Sadržaji na ovoj web stranici služe informativnoj svrsi. Trudimo se da
          informacije budu tačne i ažurne, ali ne preuzimamo odgovornost za
          eventualne greške ili propuste. Za pravno obavezujuće informacije
          preporučujemo da nas kontaktirate direktno.
        </p>

        <h2>Autorska prava</h2>
        <p>
          Svi tekstovi, grafike, logo i ostali sadržaji na ovoj stranici
          zaštićeni su autorskim pravima i ne mogu se kopirati, mijenjati niti
          koristiti u komercijalne svrhe bez prethodne pisane saglasnosti{" "}
          {AGENCY}, osim u mjeri u kojoj je to izričito dozvoljeno primjenjivim
          propisima.
        </p>
      </div>
    </section>
  );
}
