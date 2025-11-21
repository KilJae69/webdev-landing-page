import PageHeading from "@/components/common/page-heading";

import type { Metadata } from "next";
import { metaPrivacy } from "@/lib/metadata";
export const metadata: Metadata = metaPrivacy();

export default function PrivacyPage() {
  const AGENCY = "Vaša agencija d.o.o."; // prilagodi
  const CONTACT_EMAIL = "privacy@vasadomena.com"; // prilagodi
  const CONTACT_ADDRESS = "Ulica i broj, Grad, Država"; // prilagodi
  const LAST_UPDATED = "30.09.2025"; // osvježi po potrebi

  return (
    <section className="mb-[80px]">
      <PageHeading title="Politika privatnosti" showHomeLink showContactLink />
      <div className="container mx-auto max-w-3xl px-6 py-12 prose prose-lg lg:prose-xl ">
        <p className="text-sm text-neutral-500">
          Posljednje ažuriranje: {LAST_UPDATED}
        </p>

        <h2>1. Uvod</h2>
        <p>
          Ova Politika privatnosti objašnjava kako {AGENCY} (&quot;mi&quot;,
          &ldquo;nas&rdquo;, &ldquo;naše&rdquo;) prikuplja, koristi i štiti vaše
          lične podatke kada koristite našu web stranicu, kontakt formu i druge
          usluge. Molimo vas da ovaj dokument pažljivo pročitate.
        </p>

        <h2>2. Ko smo mi</h2>
        <p>
          {AGENCY} pruža usluge komunikacijske strategije, digitalnog marketinga
          i povezanih konzultantskih usluga. Za sva pitanja u vezi privatnosti
          podataka možete nas kontaktirati na{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> ili poštom na{" "}
          {CONTACT_ADDRESS}.
        </p>

        <h2>3. Koje podatke prikupljamo</h2>
        <ul>
          <li>
            <strong>Podaci iz kontakt forme:</strong> naziv firme, ime i
            prezime, email adresa, broj telefona, web stranica, poruka.
          </li>
          <li>
            <strong>Tehnički podaci:</strong> IP adresa, tip uređaja i
            preglednika, osnovne informacije o sesiji (kolačići i slične
            tehnologije).
          </li>
          <li>
            <strong>Analitika:</strong> agregirani podaci o korištenju web
            stranice (npr. posjećene stranice, trajanje posjete).
          </li>
        </ul>

        <h2>4. Svrha i pravni osnov obrade</h2>
        <ul>
          <li>
            <strong>Odgovor na upit / sklapanje ugovora:</strong> obrada
            podataka iz kontakt forme kako bismo vas kontaktirali, dali ponudu
            i, po potrebi, zaključili ugovor (pravni osnov: izvršenje ugovora
            ili predugovorne radnje).
          </li>
          <li>
            <strong>Legitimni interes:</strong> unapređenje funkcionalnosti i
            sigurnosti web stranice te sprečavanje zloupotreba.
          </li>
          <li>
            <strong>Saglasnost:</strong> za određene marketinške komunikacije i
            kolačiće koji nisu neophodni za rad stranice.
          </li>
          <li>
            <strong>Zakonska obaveza:</strong> čuvanje knjigovodstvene i
            ugovorne dokumentacije kada je primjenjivo.
          </li>
        </ul>

        <h2>5. Kolačići i slične tehnologije</h2>
        <p>
          Koristimo neophodne kolačiće za osnovno funkcionisanje web stranice
          te, po potrebi, analitičke i/ili marketinške kolačiće uz vašu
          saglasnost. Postavke kolačića možete promijeniti u svom pregledniku
          ili kroz baner za kolačiće (ako je prisutan).
        </p>

        <h2>6. Alati trećih strana</h2>
        <p>
          Možemo koristiti usluge trećih strana (npr. pružaoce hostinga,
          analitike, email dostave). Ovi partneri obrađuju podatke u naše ime,
          na osnovu odgovarajućih ugovora o obradi podataka i standarda
          sigurnosti.
        </p>

        <h2>7. Dijeljenje podataka</h2>
        <p>
          Ne prodajemo vaše lične podatke. Podatke dijelimo samo sa pouzdanim
          izvršiocima obrade (procesorima) i kada je to zakonom propisano ili
          neophodno za zaštitu naših prava i legitimnih interesa.
        </p>

        <h2>8. Prenos podataka izvan vaše države/EU</h2>
        <p>
          Ako se podaci prenose izvan vaše države ili Evropske unije, poduzet
          ćemo odgovarajuće mjere zaštite (npr. standardne ugovorne klauzule ili
          druge odgovarajuće mehanizme u skladu s važećim propisima).
        </p>

        <h2>9. Rok čuvanja</h2>
        <ul>
          <li>
            <strong>Kontakt upiti:</strong> do 12 mjeseci od posljednje
            komunikacije ili duže ako pređemo u ugovorni odnos.
          </li>
          <li>
            <strong>Ugovorna/finansijska dokumentacija:</strong> u skladu sa
            zakonskim rokovima čuvanja.
          </li>
          <li>
            <strong>Kolačići:</strong> u skladu sa postavkama i vrstom
            kolačića.
          </li>
        </ul>

        <h2>10. Vaša prava</h2>
        <ul>
          <li>Pravo na pristup i dobijanje kopije svojih podataka</li>
          <li>Pravo na ispravku netačnih ili nepotpunih podataka</li>
          <li>
            Pravo na brisanje (&quot;pravo na zaborav&quot;) u uslovima
            predviđenim važećim propisima
          </li>
          <li>Pravo na ograničenje obrade</li>
          <li>Pravo na prenosivost podataka</li>
          <li>
            Pravo na prigovor na obradu zasnovanu na legitimnom interesu ili u
            svrhe direktnog marketinga
          </li>
          <li>
            Pravo na povlačenje saglasnosti (kada se obrada zasniva na
            saglasnosti), bez utjecaja na zakonitost obrade prije povlačenja
          </li>
          <li>
            Pravo da podnesete pritužbu nadležnom nadzornom organu za zaštitu
            podataka o ličnosti.
          </li>
        </ul>

        <h2>11. Kako ostvariti svoja prava</h2>
        <p>
          Za ostvarivanje svojih prava možete nam se obratiti na{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> uz dovoljno
          informacija da vas možemo pouzdano identifikovati. Na vaš zahtjev
          odgovorit ćemo u razumnom roku, u skladu s važećim propisima.
        </p>

        <h2>12. Sigurnost podataka</h2>
        <p>
          Primjenjujemo tehničke i organizacione mjere zaštite (npr. ograničen
          pristup, šifrovanje gdje je moguće, minimizaciju podataka). Ipak,
          nijedan sistem nije 100% siguran, pa savjetujemo da i vi pažljivo
          rukujete svojim ličnim podacima na internetu.
        </p>

        <h2>13. Maloljetnici</h2>
        <p>
          Naše usluge nisu namijenjene djeci. Ako smatrate da je maloljetno lice
          dostavilo lične podatke bez saglasnosti roditelja/staratelja,
          kontaktirajte nas kako bismo preduzeli odgovarajuće mjere.
        </p>

        <h2>14. Izmjene ove politike</h2>
        <p>
          Ova Politika privatnosti može povremeno biti izmijenjena. Nova verzija
          biće objavljena na ovoj stranici sa ažuriranim datumom posljednje
          izmjene. Preporučujemo da povremeno provjerite ovu stranicu.
        </p>

        <h2>15. Kontakt</h2>
        <address className="not-italic">
          {AGENCY}
          <br />
          {CONTACT_ADDRESS}
          <br />
          Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </address>
      </div>
    </section>
  );
}
