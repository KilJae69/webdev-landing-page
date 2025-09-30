import PageHeading from "@/components/common/page-heading";

import type { Metadata } from "next";
import { metaImpressum } from "@/lib/metadata";
export const metadata: Metadata = metaImpressum();


export default function ImpressumPage() {
  const AGENCY = "Vaša PR agencija d.o.o."; // pravni naziv
  const LEGAL_ID = "MB: 12345678 | PIB: 109876543"; // prilagodi
  const CONTACT_EMAIL = "office@vasadomena.com";
  const PHONE = "+381 11 123 45 67"; // prilagodi
  const ADDRESS = "Ulica i broj, 11000 Beograd, Srbija";
  const RESPONSIBLE_PERSON = "Ime Prezime, direktor"; // odgovorno lice
  const HOSTING = "Naziv hosting provajdera, grad, država"; // opcionalno
  const LAST_UPDATED = "30.09.2025";

  return (
    <section className="section-margin">
      <PageHeading title="Impressum" showHomeLink showContactLink />
      <div className="prose-lg lg:prose-xl prose prose-neutral container mx-auto max-w-3xl px-6 py-12">
        <p className="text-sm text-neutral-500">
          Poslednje ažuriranje: {LAST_UPDATED}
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

        <h2>Delatnost</h2>
        <p>
          Odnosi s javnošću, komunikacijske strategije, digitalni PR i srodne
          usluge.
        </p>

        <h2>Hosting</h2>
        <p>{HOSTING}</p>

        <h2>Napomena</h2>
        <p>
          Sadržaji na ovom sajtu služe informativnoj svrsi. Trudimo se da
          informacije budu tačne i ažurne, ali ne preuzimamo odgovornost za
          eventualne greške ili izostavljanja. Za pravno obavezujuće informacije
          obratite nam se direktno.
        </p>

        <h2>Autorska prava</h2>
        <p>
          Svi tekstovi, grafike, logo i drugi sadržaji su zaštićeni autorskim
          pravima i ne mogu se koristiti bez prethodne saglasnosti {AGENCY},
          osim u meri dozvoljenoj zakonom.
        </p>
      </div>
    </section>
  );
}
