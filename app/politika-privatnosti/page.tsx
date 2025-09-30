import PageHeading from "@/components/common/page-heading";

import type { Metadata } from "next";
import { metaPrivacy } from "@/lib/metadata";
export const metadata: Metadata = metaPrivacy();

export default function PrivacyPage() {
  const AGENCY = "Vaša PR agencija d.o.o."; // prilagodi
  const CONTACT_EMAIL = "privacy@vasadomena.com"; // prilagodi
  const CONTACT_ADDRESS = "Ulica i broj, 11000 Beograd, Srbija"; // prilagodi
  const LAST_UPDATED = "30.09.2025"; // osveži po potrebi

  return (
    <section className="section-margin">
      <PageHeading title="Politika privatnosti" showHomeLink showContactLink />
      <div className="container mx-auto max-w-3xl px-6 py-12 prose prose-lg lg:prose-xl prose-headings:scroll-mt-28">
        <p className="text-sm text-neutral-500">Poslednje ažuriranje: {LAST_UPDATED}</p>

        <h2>1. Uvod</h2>
        <p>
          Ova Politika privatnosti objašnjava kako {AGENCY} (&quot;mi&quot;, &ldquo;nas&rdquo;, &ldquo;naše&rdquo;)
          prikuplja, koristi i štiti vaše lične podatke kada koristite naš sajt,
          formu za kontakt i druge usluge. Pažljivo pročitajte ovaj dokument.
        </p>

        <h2>2. Ko smo mi</h2>
        <p>
          {AGENCY} pruža usluge odnosa s javnošću, komunikacijske strategije i
          digitalnog PR-a. Za sva pitanja u vezi privatnosti, kontaktirajte nas na{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> ili poštom na {CONTACT_ADDRESS}.
        </p>

        <h2>3. Koje podatke prikupljamo</h2>
        <ul>
          <li>
            <strong>Podaci iz kontakt forme:</strong> naziv firme, ime i prezime,
            email adresa, broj telefona, web stranica, poruka.
          </li>
          <li>
            <strong>Tehnički podaci:</strong> IP adresa, tip uređaja i pregledača,
            osnovne informacije o sesiji (kolačići i slične tehnologije).
          </li>
          <li>
            <strong>Analitika:</strong> agregirani podaci o korišćenju sajta (npr. posećene stranice, trajanje posete).
          </li>
        </ul>

        <h2>4. Svrha i pravni osnov obrade</h2>
        <ul>
          <li>
            <strong>Odgovor na upit / sklapanje ugovora:</strong> obrada podataka
            iz forme za kontakt da bismo vas kontaktirali i dali ponudu (pravni osnov: izvršenje ugovora ili predugovorne radnje).
          </li>
          <li>
            <strong>Legitimni interes:</strong> unapređenje sajta, sprečavanje zloupotreba.
          </li>
          <li>
            <strong>Saglasnost:</strong> za određene marketinške komunikacije i kolačiće koji nisu neophodni.
          </li>
          <li>
            <strong>Zakonska obaveza:</strong> čuvanje knjigovodstvene/ugovorne dokumentacije kada je primenljivo.
          </li>
        </ul>

        <h2>5. Kolačići i slične tehnologije</h2>
        <p>
          Koristimo neophodne kolačiće za funkcionisanje sajta i, po potrebi,
          analitičke/marketinške kolačiće uz vašu saglasnost. Podešavanja možete
          promeniti u podešavanjima pregledača ili kroz baner za kolačiće (ako je prisutan).
        </p>

        <h2>6. Alati trećih lica</h2>
        <p>
          Možemo koristiti usluge trećih strana (npr. dobavljače hostinga,
          analitike, email dostave). Ovi partneri obrađuju podatke u naše ime
          prema odgovarajućim ugovorima o obradi i standardima bezbednosti.
        </p>

        <h2>7. Deljenje podataka</h2>
        <p>
          Ne prodajemo vaše lične podatke. Podatke delimo samo sa pouzdanim
          izvršiocima obrade (procesorima) i kada to zahteva zakon ili je
          neophodno za zaštitu naših prava.
        </p>

        <h2>8. Prenos podataka van Srbije/EU</h2>
        <p>
          Ako se podaci prenose van Srbije ili Evropske unije, preduzećemo
          odgovarajuće mere zaštite (npr. standardne ugovorne klauzule).
        </p>

        <h2>9. Rok čuvanja</h2>
        <ul>
          <li>
            <strong>Kontakt upiti:</strong> do 12 meseci od poslednje komunikacije ili duže ako pređemo u ugovorni odnos.
          </li>
          <li>
            <strong>Ugovorna/finansijska dokumentacija:</strong> u skladu sa zakonskim rokovima.
          </li>
          <li>
            <strong>Kolačići:</strong> u skladu sa podešavanjima i vrstom kolačića.
          </li>
        </ul>

        <h2>10. Vaša prava</h2>
        <ul>
          <li>Pravo na pristup i dobijanje kopije podataka</li>
          <li>Pravo na ispravku netačnih podataka</li>
          <li>Pravo na brisanje (“pravo na zaborav”) u uslovima predviđenim zakonom</li>
          <li>Pravo na ograničenje obrade</li>
          <li>Pravo na prenosivost podataka</li>
          <li>Pravo na prigovor na obradu zasnovanu na legitimnom interesu ili marketing</li>
          <li>Pravo na povlačenje saglasnosti (kada je obrada zasnovana na njoj)</li>
          <li>
            Pravo da podnesete pritužbu nadležnom nadzornom organu (npr. Poverenik za informacije od javnog značaja i zaštitu podataka o ličnosti u RS).
          </li>
        </ul>

        <h2>11. Kako ostvariti svoja prava</h2>
        <p>
          Pošaljite zahtev na <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> sa
          dovoljno informacija da vas identifikujemo. Odgovorićemo u razumnom roku
          u skladu sa važećim propisima.
        </p>

        <h2>12. Bezbednost podataka</h2>
        <p>
          Primenujemo tehničke i organizacione mere (šifrovanje, kontrola pristupa,
          minimizacija podataka). Ipak, nijedan sistem nije 100% siguran; savetujemo
          pažljivo rukovanje ličnim podacima na internetu.
        </p>

        <h2>13. Maloletnici</h2>
        <p>
          Naše usluge nisu namenjene deci. Ako smatrate da je maloletnik dostavio
          podatke bez saglasnosti, kontaktirajte nas kako bismo preduzeli mere.
        </p>

        <h2>14. Izmene ove politike</h2>
        <p>
          Politika može biti povremeno izmenjena. Nova verzija biće objavljena na
          ovoj stranici sa ažuriranim datumom.
        </p>

        <h2>15. Kontakt</h2>
        <address className="not-italic">
          {AGENCY}<br />
          {CONTACT_ADDRESS}<br />
          Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </address>
      </div>
    </section>
  );
}
