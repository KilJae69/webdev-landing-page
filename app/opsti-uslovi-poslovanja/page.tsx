import type { Metadata } from "next";
import { metaTerms } from "@/lib/metadata";
import PageHeading from "@/components/common/page-heading";

export const metadata: Metadata = metaTerms();

export default function TermsPage() {
  const AGENCY = "Vaša PR agencija d.o.o."; // prilagodi
  const CONTACT_EMAIL = "office@vasadomena.com"; // prilagodi
  const CONTACT_ADDRESS = "Ulica i broj, 11000 Beograd, Srbija"; // prilagodi
  const LAST_UPDATED = "30.09.2025";

  return (
    <section className="section-margin">
      <PageHeading
        title="Opšti uslovi poslovanja"
        showHomeLink
        showContactLink
      />
      <div className="prose prose-neutral prose-lg lg:prose-xl container mx-auto max-w-3xl px-6 py-12">
        <p className="text-sm text-neutral-500">
          Poslednje ažuriranje: {LAST_UPDATED}
        </p>

        <h2>1. Uvod</h2>
        <p>
          Ovi Opšti uslovi poslovanja („Uslovi“) uređuju korišćenje sajta,
          slanje upita i pružanje usluga koje nudi {AGENCY} („Mi“, „Nas“,
          „Naše“). Korišćenjem naših usluga prihvatate ove Uslove.
        </p>

        <h2>2. Opis usluga</h2>
        <p>
          Pružamo usluge odnosa s javnošću, komunikacijske strategije, sadržaja
          i savetovanja. Konkretnu specifikaciju, rokove i cenu definišemo u
          ponudi/ugovoru.
        </p>

        <h2>3. Ponuda i ugovor</h2>
        <ul>
          <li>
            Ponude su informativne i važe 15 dana, osim ako nije drugačije
            navedeno.
          </li>
          <li>Ugovor nastaje prihvatanjem ponude ili potpisivanjem ugovora.</li>
          <li>
            Izmene obima posla zahtevaju pisanu saglasnost i mogu uticati na
            rok/cenu.
          </li>
        </ul>

        <h2>4. Obaveze klijenta</h2>
        <ul>
          <li>
            Obezbediti tačne informacije, materijale i blagovremene povratne
            informacije.
          </li>
          <li>Imati ovlašćenja za korišćenje dostavljenih sadržaja/žigova.</li>
          <li>Poštovati rokove plaćanja i komunikacione procedure.</li>
        </ul>

        <h2>5. Naknada i plaćanje</h2>
        <ul>
          <li>
            Fiksna cena, mesečni honorar ili po projektu – prema ponudi/ugovoru.
          </li>
          <li>
            Rok plaćanja je 7 ili 14 dana od datuma fakture, osim ako nije
            drugačije dogovoreno.
          </li>
          <li>
            Kašnjenje plaćanja može suspendovati rad i povlači zakonsku zateznu
            kamatu.
          </li>
        </ul>

        <h2>6. Rokovi i isporuke</h2>
        <p>
          Rokovi se računaju od dana prijema svih potrebnih informacija i uplate
          akontacije (ako je predviđena). Nepredviđeni događaji mogu uticati na
          rokove – o tome pravovremeno obaveštavamo.
        </p>

        <h2>7. Intelektualna svojina</h2>
        <ul>
          <li>
            Autorska prava nad kreiranim sadržajem pripadaju nama do potpunog
            izmirenja obaveza. Po uplati, klijentu se dodeljuje licenca/pravna
            prerada prema ugovoru.
          </li>
          <li>
            Treća lica (stock, fontovi, muzika) podležu sopstvenim licencama.
          </li>
          <li>
            Pravo na portfolio: možemo prikazati urađeni rad u referencama, osim
            ako ugovorom nije isključeno.
          </li>
        </ul>

        <h2>8. Ograničenje odgovornosti</h2>
        <p>
          Ne garantujemo rezultate koji zavise od trećih strana (mediji,
          platforme, algoritmi). Naša ukupna odgovornost ograničena je na iznos
          stvarno plaćenih naknada za poslednjih 12 meseci.
        </p>

        <h2>9. Poverljivost</h2>
        <p>
          Obaveze poverljivosti važe tokom saradnje i 2 godine nakon prestanka,
          osim kad je otkrivanje neophodno po zakonu ili uz vašu pisanu
          saglasnost.
        </p>

        <h2>10. Raskid i pauza</h2>
        <ul>
          <li>
            Svaka strana može raskinuti ugovor uz otkazni rok (npr. 30 dana) ako
            je ugovorom predviđeno.
          </li>
          <li>Do datuma raskida obračunavaju se izvršeni radovi i troškovi.</li>
          <li>Značajno kršenje Uslova daje pravo na hitan raskid.</li>
        </ul>

        <h2>11. Zaštita podataka</h2>
        <p>
          Obradu ličnih podataka vršimo u skladu sa Politikom privatnosti.
          Molimo da je pažljivo pročitate.
        </p>

        <h2>12. Merenje rezultata i garancije</h2>
        <p>
          PR aktivnosti zavise od brojnih eksternih faktora; stoga ne
          garantujemo medijsku objavu/rezultat osim ako izričito nije ugovoreno.
        </p>

        <h2>13. Viša sila</h2>
        <p>
          Strane ne odgovaraju za kašnjenje/nenačinjenu štetu izazvanu
          okolnostima van razumnog uticaja (npr. kvarovi, prekidi usluga trećih
          strana, elementarne nepogode).
        </p>

        <h2>14. Izmene uslova</h2>
        <p>
          Uslove možemo povremeno izmeniti. Nova verzija važi od objave na ovoj
          stranici.
        </p>

        <h2>15. Merenje prava i nadležnost</h2>
        <p>
          Ovi Uslovi tumače se prema pravu Republike Srbije. Za sporove je
          nadležan sud u Beogradu, osim ako ugovorom nije drugačije određeno.
        </p>

        <h2>16. Kontakt</h2>
        <address className="not-italic">
          {AGENCY} — {CONTACT_ADDRESS}
          <br />
          Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </address>
      </div>
    </section>
  );
}
