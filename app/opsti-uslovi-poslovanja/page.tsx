import type { Metadata } from "next";
import { metaTerms } from "@/lib/metadata";
import PageHeading from "@/components/common/page-heading";

export const metadata: Metadata = metaTerms();

export default function TermsPage() {
  const AGENCY = "Vaša web agencija d.o.o."; // prilagodi
  const CONTACT_EMAIL = "office@vasadomena.com"; // prilagodi
  const CONTACT_ADDRESS = "Ulica i broj, Grad, Država"; // prilagodi
  const LAST_UPDATED = "30.09.2025";

  return (
    <section className="mb-[80px]">
      <PageHeading
        title="Opći uslovi poslovanja"
        showHomeLink
        showContactLink
      />
      <div className="prose prose-neutral prose-lg lg:prose-xl container mx-auto max-w-3xl px-6 py-12">
        <p className="text-sm text-neutral-500">
          Posljednje ažuriranje: {LAST_UPDATED}
        </p>

        <h2>1. Uvod</h2>
        <p>
          Ovi Opći uslovi poslovanja (&quot;Uslovi&quot;) uređuju korištenje
          web stranice, slanje upita i pružanje usluga koje nudi {AGENCY} (
          &quot;mi&quot;, &quot;nas&quot;, &quot;naše&quot;). Korištenjem naše
          web stranice i usluga, smatrat će se da ste upoznati s ovim Uslovima i
          da ih prihvatate.
        </p>

        <h2>2. Opis usluga</h2>
        <p>
          {AGENCY} pruža usluge dizajna i razvoja web stranica, dorade i
          redizajna postojećih stranica, integracije sa odabranim alatima trećih
          strana (npr. analitika, newsletter, CMS) te povezane savjetodavne
          usluge. Konkretan opseg usluga, rokovi i cijena definišu se u
          ponudi/ugovoru za pojedinačni projekat.
        </p>

        <h2>3. Ponuda i ugovor</h2>
        <ul>
          <li>
            Ponude su informativne i, osim ako nije drugačije navedeno, važe
            15 dana od datuma slanja.
          </li>
          <li>
            Ugovor nastaje prihvatanjem ponude (pisanim putem ili elektronski) i
           /ili potpisivanjem posebnog ugovora.
          </li>
          <li>
            Svaka promjena obima posla nakon prihvatanja ponude zahtijeva
            pisanu saglasnost i može uticati na rok isporuke i ukupnu cijenu.
          </li>
        </ul>

        <h2>4. Obaveze klijenta</h2>
        <ul>
          <li>
            Dostaviti tačne i potpune informacije, materijale (tekst, slike,
            logotip, sadržaj) i blagovremene povratne informacije.
          </li>
          <li>
            Osigurati da ima sva potrebna prava za korištenje dostavljenih
            materijala (npr. autorska prava, žigovi, licence).
          </li>
          <li>
            Poštovati dogovorene rokove za dostavljanje sadržaja i odobravanje
            faza, kao i rokove plaćanja.
          </li>
        </ul>

        <h2>5. Naknada i plaćanje</h2>
        <ul>
          <li>
            Usluge se naplaćuju kao fiksna cijena, mjesečni honorar ili po
            projektu – u skladu sa ponudom/ugovorom.
          </li>
          <li>
            Rok plaćanja (npr. 7 ili 14 dana od datuma fakture) definira se u
            ponudi/ugovoru, osim ako nije drugačije dogovoreno.
          </li>
          <li>
            Zakašnjelo plaćanje može dovesti do zastoja ili privremene obustave
            rada na projektu, kao i do obračuna zateznih kamata prema važećim
            propisima.
          </li>
        </ul>

        <h2>6. Rokovi i isporuke</h2>
        <p>
          Rokovi iz ponude računaju se od trenutka kada primimo sve potrebne
          informacije i materijale te eventualnu avansnu uplatu (ako je
          predviđena). Nepredviđeni događaji (npr. kašnjenje u dostavi
          sadržaja, tehnički problemi kod trećih strana) mogu uticati na rokove,
          o čemu ćemo vas blagovremeno obavijestiti.
        </p>

        <h2>7. Intelektualno vlasništvo</h2>
        <ul>
          <li>
            Autorska prava nad izrađenom web stranicom, dizajnom i kodom
            zadržavamo do potpunog izmirenja svih finansijskih obaveza prema
            nama.
          </li>
          <li>
            Nakon potpune uplate, klijentu se dodjeljuje pravo korištenja
            izrađenog rješenja u skladu s ugovorom (npr. neograničeno
            korištenje za vlastite potrebe).
          </li>
          <li>
            Elementi trećih strana (npr. stock fotografije, fontovi, dodaci,
            biblioteke) mogu biti predmet posebnih licenci koje ostaju u
            vlasništvu nosilaca tih prava.
          </li>
          <li>
            Zadržavamo pravo da završene ili djelimično završene projekte, u
            mjeri u kojoj ne otkrivaju povjerljive informacije, prikažemo u
            našem portfoliju, na web stranici i marketinškim materijalima, osim
            ako ugovorom nije izričito drugačije dogovoreno.
          </li>
        </ul>

        <h2>8. Ograničenje odgovornosti</h2>
        <p>
          Trudimo se da web stranice budu tehnički ispravne i optimizirane,
          ali ne možemo garantovati rezultate koji zavise od trećih strana
          (npr. algoritmi pretraživača, platforme, hosting provajderi,
          oglašivačke mreže). Naša ukupna odgovornost po bilo kom osnovu
          ograničena je na iznos stvarno plaćenih naknada u posljednjih 12
          mjeseci za uslugu u vezi s kojom je nastao zahtjev za naknadu štete.
        </p>

        <h2>9. Povjerljivost</h2>
        <p>
          Sve informacije koje dobijemo od klijenta tretiramo kao povjerljive i
          koristimo ih isključivo u svrhu realizacije projekta. Obaveza
          povjerljivosti važi tokom trajanja saradnje i određeni period nakon
          njenog završetka, osim u slučajevima kada smo zakonom dužni otkriti
          određene informacije ili kada klijent da pisanu saglasnost.
        </p>

        <h2>10. Raskid i pauza</h2>
        <ul>
          <li>
            Svaka strana može raskinuti ugovor pod uslovima definisanim u
            pojedinačnom ugovoru (npr. otkazni rok od 30 dana).
          </li>
          <li>
            U slučaju raskida, klijent je dužan platiti sve do tada izvršene
            radove i nastale troškove u skladu s ugovorom.
          </li>
          <li>
            U slučaju značajnog kršenja ovih Uslova ili ugovora od strane
            klijenta, zadržavamo pravo na hitan raskid i obustavu dalje
            saradnje.
          </li>
        </ul>

        <h2>11. Zaštita podataka</h2>
        <p>
          Obradu ličnih podataka vršimo u skladu s našom Politikom privatnosti.
          Molimo vas da je pažljivo pročitate, jer je sastavni dio ovih Uslova.
        </p>

        <h2>12. Mjerenje rezultata i garancije</h2>
        <p>
          Optimiziramo web stranice za bolje korisničko iskustvo i tehničke
          performanse, ali ne možemo garantovati određene pozicije na
          pretraživačima, broj posjetilaca, upita ili prodaja, budući da ti
          rezultati zavise od niza faktora koji su izvan našeg direktnog
          utjecaja (npr. konkurencija, sadržaj, budžeti za oglase).
        </p>

        <h2>13. Viša sila</h2>
        <p>
          Strane ne odgovaraju za kašnjenja ili neizvršenje obaveza uzrokovano
          okolnostima izvan razumnog utjecaja (npr. tehnički kvarovi širih
          razmjera, prekidi internet usluga, elementarne nepogode, ozbiljni
          sigurnosni incidenti kod trećih strana).
        </p>

        <h2>14. Izmjene uslova</h2>
        <p>
          Ove Uslove možemo povremeno izmijeniti. Nova verzija stupa na snagu
          danom objave na ovoj stranici, uz ažurirani datum posljednjeg
          ažuriranja. Preporučujemo da povremeno provjerite ovu stranicu.
        </p>

        <h2>15. Mjerodavno pravo i nadležnost</h2>
        <p>
          Na ove Uslove primjenjuje se mjerodavno pravo i nadležnost suda
          kako je definisano u pojedinačnom ugovoru između nas i klijenta. U
          slučaju nepostojanja posebne odredbe, strane će nastojati spor riješiti
          mirnim putem prije pokretanja bilo kakvog postupka.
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
