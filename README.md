# Stuanytt

En digital skoleavis med ekte redaksjonell arbeidsflyt: kladd → til godkjenning
→ publisert. Rollebasert tilgang (Admin, Redaktør, Journalist, Fotograf,
Grafisk designer, Sosiale medier-ansvarlig), knyttet til skoleår slik at
redaksjonen kan skiftes ut år for år uten å miste historikk eller arkiv.

## Teknisk stack

- **Next.js 14** (App Router) + TypeScript
- **Prisma** mot **PostgreSQL** (utviklet for [Neon](https://neon.tech))
- **NextAuth.js** - e-post/passord fra dag én, Feide forberedt i koden
- **Tailwind CSS**
- Deploy: **Vercel**

## Kom i gang lokalt

```bash
npm install
cp .env.example .env
```

Fyll ut `.env`:

- `DATABASE_URL` / `DIRECT_URL` - Postgres-tilkobling (se "Database (Neon)" under)
- `NEXTAUTH_SECRET` - generer med `openssl rand -base64 32`
- `NEXTAUTH_URL` - `http://localhost:3000` lokalt
- `FEIDE_*` og `ANTHROPIC_API_KEY` - valgfrie, se egne avsnitt under

```bash
npx prisma migrate dev --name init
npm run dev
```

## Database (Neon - gratisnivå)

1. Opprett et gratis prosjekt på [neon.tech](https://neon.tech).
2. Kopier "Pooled connection" til `DATABASE_URL` og "Direct connection" til
   `DIRECT_URL` (Prisma trenger den direkte tilkoblingen for migreringer).
3. Kjør `npx prisma migrate deploy` (produksjon) eller `migrate dev` (lokalt).

## Opprette den første lærerkontoen (admin)

Det finnes ingen "opprett konto"-side i appen med vilje - kontoer opprettes av
en administrator. Den aller første admin-kontoen og det første skoleåret
opprettes derfor med seed-scriptet:

```bash
SEED_SCHOOL_YEAR="2026/2027" \
SEED_ADMIN_NAME="Ola Nordmann" \
SEED_ADMIN_EMAIL="ola@skolen.no" \
SEED_ADMIN_PASSWORD="et-sikkert-passord" \
npm run prisma:seed
```

Dette oppretter skoleåret som "gjeldende" og gir kontoen rollen `ADMIN` for
det året. Logg inn på `/login` med e-post/passord.

Etter dette gjøres all videre brukeradministrasjon i appen under
**Dashbord → Brukere** (kun synlig for Admin).

## Roller og rettigheter

Rettigheter er **alltid** knyttet til rollen en konto har for **gjeldende
skoleår** - aldri til en bestemt e-postadresse. Det betyr blant annet at
Admin-rollen fritt kan overføres til en annen lærer: gå til
**Dashbord → Brukere**, velg en konto, og sett rollen til `Admin (lærer)` for
gjeldende skoleår. Den forrige adminen kan samtidig settes til en annen rolle
eller beholde sin.

Rollene:

| Rolle | Kan |
|---|---|
| Admin (lærer) | Alt Redaktør kan, i tillegg til brukeradministrasjon og "Avslutt skoleår" |
| Redaktør | Godkjenne/avvise og publisere saker, i tillegg til alt andre roller kan |
| Journalist / Fotograf / Grafisk designer / Sosiale medier-ansvarlig | Opprette og redigere egne kladder |

### Legge til / fjerne roller

Under **Dashbord → Brukere**:

- **Ny konto**: fyll ut navn, e-post, passord og velg rolle. Kontoen får
  automatisk rollen for gjeldende skoleår.
- **Endre rolle**: bruk rolle-nedtrekket på brukerens rad. Dette oppretter
  eller oppdaterer rolletildelingen for gjeldende skoleår - historikken fra
  tidligere år endres ikke.
- **Deaktivere/reaktivere**: knappen "Aktiv — deaktiver" / "Deaktivert —
  reaktiver". Kontoer slettes aldri, kun deaktiveres, slik at bylines i
  arkivet og redaksjonshistorikken forblir korrekte. En reaktivert konto kan
  få en ny rolletildeling for det nye skoleåret.

Elevkontoer opprettes på nøyaktig samme måte som lærerkontoer (samme skjema),
men er ikke satt opp med noe eget innloggingsflow utover e-post/passord i
denne runden - det tas som en ren driftsoppgave senere.

## Godkjenningsflyt

1. Et redaksjonsmedlem oppretter en kladd under **Dashbord → Ny sak**,
   fyller ut tittel, ingress, kategori, brødtekst, bilde-URL og bidragsytere
   (byline), og lagrer.
2. Når saken er klar, trykker forfatteren **"Lagre og send til
   godkjenning"**. Saken får status `Til godkjenning` og forsvinner fra
   forfatterens redigeringsmuligheter (utenom for Redaktør/Admin).
3. En Redaktør eller Admin ser saken under **Dashbord → Til godkjenning** og
   kan:
   - **Godkjenne og publisere** - saken får status `Publisert`, får satt
     publiseringsdato, og vises på forsiden/kategorisider/arkiv umiddelbart.
   - **Avvise** - saken får status `Avvist`, med valgfri begrunnelse som vises
     til forfatteren. Når forfatteren redigerer saken på nytt, går den
     automatisk tilbake til `Kladd` og kan sendes inn på nytt.

Bidragsyternes navn og rolle lagres som tekst direkte på saken når de legges
til i redigeringsvisningen (i tillegg til en kobling til kontoen). Det betyr
at bylines i arkivet forblir korrekte selv om kontoen som skrev saken senere
deaktiveres.

## "Avslutt skoleår"

Under **Dashbord → Avslutt skoleår** (kun Admin):

- **Skoleår**: opprett et nytt skoleår (f.eks. "2027/2028") og sett det som
  gjeldende når den nye redaksjonen er klar til å ta over. Det forrige året
  forblir i historikken og kan velges på **Redaksjonen**-siden.
- **Avslutt skoleår**: velg et skoleår, kryss av kontoene som skal
  deaktiveres (f.eks. elever/redaksjonsmedlemmer som slutter), og trykk
  "Deaktiver valgte kontoer". Dette skjer **aldri automatisk** - det er
  alltid en bevisst handling en administrator utfører. En deaktivert konto
  kan reaktiveres og få ny rolle senere dersom personen kommer tilbake.

## "Foreslå teaser" (valgfritt, Claude API)

Sett `ANTHROPIC_API_KEY` i miljøvariablene (kun server-side, eksponeres aldri
til klienten) for å aktivere knappen "Foreslå teaser" i sakredigeringen. Uten
nøkkelen viser knappen bare en feilmelding, resten av appen fungerer som
normalt. Modellen kan overstyres med `ANTHROPIC_MODEL` (standard:
`claude-haiku-4-5-20251001`).

## Nyhetstips (valgfritt, Claude API + Vercel Cron)

Hver torsdag søker en agent (Claude med web-søk) etter aktuelle,
troverdige nyheter fra den siste uken - med vekt på Stovner/Østkanten i
Oslo, samt store nasjonale nyheter. Resultatet blir liggende som
**forslag** under **Dashbord → Nyhetstips**, synlig kun for Redaktør/Admin.

Viktig: agenten leverer **aldri** en gjengivelse av kildeartikkelen -
det ville vært ulovlig. For hvert tips kan redaktøren velge:

- **"Skriv utkast for meg"** - Claude skriver et førsteutkast til
  brødtekst med egne ord (bruker web-søk for faktasjekk), tydelig merket
  som AI-generert i redigeringsvisningen. Skal alltid leses gjennom og
  faktasjekkes før det sendes til godkjenning - akkurat som et hvilket
  som helst annet utkast går det gjennom hele den vanlige
  godkjenningsflyten, ingenting publiseres automatisk.
- **"Jeg skriver selv"** - oppretter en tom kladd (med forslaget i
  ingressen som referanse) som redaksjonen skriver fra bunnen av.
- **"Avvis"** - fjerner tipset.

Fra samme side kan Redaktør/Admin også trykke **"Kjør søket nå"** for å
utløse søket manuelt (`POST /api/news-tips/run-now`, krever innlogget
Redaktør/Admin-sesjon) i stedet for å vente til torsdagens cron-jobb.

Oppsett:

1. Krever `ANTHROPIC_API_KEY` (samme som "Foreslå teaser" over).
2. Sett `CRON_SECRET` til en tilfeldig verdi (f.eks. `openssl rand -base64
   32`) - dette hindrer at andre enn Vercels egen cron-jobb kan trigge
   søket. Legg samme verdi inn i miljøvariablene i Vercel.
3. `vercel.json` inneholder allerede cron-oppsettet (hver torsdag kl. 05:00
   UTC) - ingen ekstra konfigurasjon trengs i Vercel-dashbordet utover
   at prosjektet er koblet til git-repoet.
4. Modellen kan overstyres med `ANTHROPIC_TIPS_MODEL` (standard:
   `claude-sonnet-5`).

Uten `ANTHROPIC_API_KEY` finner ikke cron-jobben noen tips (feiler stille),
og siden viser bare en tom liste - resten av appen fungerer som normalt.

## Bildeopplasting (Cloudinary)

Bilder til saker og "Om oss"-siden kan enten limes inn som en URL, eller
lastes opp direkte fra dashbordet. Opplasting bruker
[Cloudinary](https://cloudinary.com), som har et gratis nivå som er mer enn
nok til denne skalaen (og som senere kan brukes til video/dokumenter også,
uten kodeendring):

1. Opprett en gratis konto på [cloudinary.com](https://cloudinary.com).
2. På forsiden av Cloudinary-dashbordet ("Dashboard") vises tre verdier med
   én gang: **Cloud name**, **API Key** og **API Secret** ("Reveal" for å
   vise den siste).
3. Legg dem inn som miljøvariabler i Vercel:
   `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
4. Redeploy.

Uten dette steget viser "Last opp bilde"-knappen en tydelig feilmelding, og
man kan fortsatt lime inn en bilde-URL manuelt - resten av appen fungerer
som normalt.

## Innsending fra elever (offentlig, ikke-innlogget)

`/send-inn` er en offentlig side der elever og andre - uten å logge inn -
kan sende redaksjonen en tekst (Word/PDF/ODT) og valgfrie bilder. Bidragene
havner under **Dashbord → Innsendinger** (Redaktør/Admin), som en enkel
innboks: dokumentet lastes ned og skrives eventuelt inn som en vanlig sak i
systemet - innsendingen blir ikke automatisk til en publisert artikkel.

Filene lastes opp **direkte fra nettleseren til Cloudinary**, ikke via vår
egen server. Grunnen er at Vercel har en langt lavere grense for hvor mye
data én forespørsel til en funksjon kan inneholde enn det f.eks. et
Word-dokument med bilder fyller opp - å sende filene innom vår egen server
ville gitt kryptiske "for stor fil"-feil på legitime innsendinger. Dette
krever et ekstra oppsett-steg i Cloudinary utover det som står under
"Bildeopplasting" over:

1. I Cloudinary-konsollet: **Settings → Upload → Upload presets → Add
   upload preset**.
2. Sett **Signing Mode** til **Unsigned**. Resten kan stå på standardverdier.
   Lagre, og noter navnet på preset-en (f.eks. `stuanytt_innsending`).
3. Legg inn to nye miljøvariabler i Vercel (merk `NEXT_PUBLIC_`-prefikset -
   disse er ment å være synlige i nettleseren, ikke hemmeligheter):
   `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` (samme cloud name som over) og
   `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` (navnet fra steg 2).
4. Redeploy.

Uten dette steget viser `/send-inn` en tydelig melding om at innsending
ikke er satt opp ennå, i stedet for et skjema som ikke fungerer. En
usignert preset lar hvem som helst som kjenner navnet laste opp filer til
Cloudinary-kontoen direkte (ikke bare via appen vår) - akseptabelt for en
skoleavis i denne skalaen, men vurder å sette en makstørrelse på filer i
selve preset-en i Cloudinary som en ekstra sperre.

Enkel spam-beskyttelse: skjemaet har et skjult "honeypot"-felt som ekte
brukere aldri fyller ut; innsendinger derfra godtas stille uten å bli
lagret. Ingen captcha er satt opp.

## Personvern

Førende prinsipp for videre utvikling: **minst mulig personopplysninger skal
være offentlig synlig som standard.** Konkret innebærer dette i dag:

- Kontoer har et eget **"Elev"**-merke (`isStudent`), uavhengig av rolle -
  en Journalist/Fotograf/Redaktør kan være enten elev eller voksen. Nye
  kontoer er **elev som standard**; en administrator må aktivt fjerne
  merket for at noen skal vises offentlig.
- Kontoer merket som elev vises **aldri** på den offentlige
  Redaksjonen-siden, verken for gjeldende eller tidligere skoleår.
- Byline (navn + rolle for bidragsytere) vises ikke lenger offentlig på
  publiserte saker (fjernet 2026-10-22). Bidragsytere lagres fortsatt på
  saken internt (`ArticleContributor`) og vises for Redaktør/Admin i
  godkjenningskøen, men ikke på `/sak/[id]` eller i saks-lister.
- For mindreårige elever bør skolens vanlige rutiner for bilde-/navnesamtykke
  dekke publisering i skoleavisen, eller et eget samtykke innhentes.
- Deaktiverte kontoer beholdes med navn/e-post for å bevare historikk (et
  bevisst valg, se "Redaksjonell arbeidsflyt"), men er ikke selv synlige
  offentlig lenger enn de var før deaktivering.
- Innsendinger via `/send-inn` (navn, valgfri e-post, melding, filer) er
  **kun** synlige for Redaktør/Admin i dashbordet, aldri offentlig. De
  slettes ikke automatisk - Redaktør/Admin bør rydde opp (arkivere/slette)
  jevnlig, spesielt innsendinger fra elever som ikke blir til publiserte
  saker.

## Feide

Feide er kodet som en ekstra innloggingsleverandør i `src/lib/auth.ts`, men
er **ikke aktivert** før `FEIDE_CLIENT_ID` og `FEIDE_CLIENT_SECRET` er satt i
miljøvariablene (avklares med skolen/Feide først). Så lenge disse mangler,
vises ikke Feide-knappen på innloggingssiden, og e-post/passord fungerer som
normalt.

## Deploy (Vercel + Neon, gratisnivå)

1. Push repoet til GitHub og importer det i [Vercel](https://vercel.com).
2. Legg inn miljøvariablene fra `.env.example` i Vercel-prosjektets
   Environment Variables (minst `DATABASE_URL`, `DIRECT_URL`,
   `NEXTAUTH_SECRET`, `NEXTAUTH_URL`).
3. Kjør `npx prisma migrate deploy` mot produksjonsdatabasen (f.eks. via
   `vercel env pull` lokalt, eller et eget migrasjonssteg i CI).
4. Kjør seed-scriptet én gang mot produksjonsdatabasen for å opprette den
   første admin-kontoen (se over).

Både Vercel og Neon sine gratisnivåer er mer enn nok til denne skalaen.

## "Edition" - den eksperimentelle WOW-utgaven (/xl)

En helt separat, visuelt ambisiøs visning av forsiden og sakene,
tilgjengelig på `/xl`, `/xl/sak/[id]` og `/xl/kategori/[slug]`. Gjenbruker
samme data (saker, avstemninger) som resten av siden via Prisma - ingen nye
API-er, ingen ny kostnadskilde.

Designvalg (se HÅNDBOK.md for full begrunnelse):

- v3: ekte avis-formspråk - `XlMasthead.tsx` gir forsiden en stor,
  trykt vignett (avisnavn, dato, dobbel regel-linje). Skarpe kanter
  (ingen `rounded-*` på bilder/kort), tynne regel-linjer mellom
  seksjoner, "stemplede" kategorimerker (`CategoryTag.tsx`, solid farge
  fremfor glass-pille) og én gjennomgående rød aksent (`--xl-red` i
  `styles.css`) for kickere/regler/"NY"-merker.
- Mørk, filmaktig forside (Ken Burns-bilder, scroll-reveal) for
  oppdagelse, men artikkelteksten vises på en lys "papir"-bakgrunn
  (`.xl-paper` i `styles.css`) - begrunnet i forskning på
  leseforståelse i mørk vs. lys modus (se kilder i
  chat-historikken/HÅNDBOK.md). Dette designvalget endres ikke selv om
  resten av paletten er gjort røffere.
- Saker grupperes i tydelige, fargede kategori-seksjoner på forsiden
  (`XlSection.tsx`), generert dynamisk ut fra `CATEGORY_ORDER` og hvilke
  kategorier som faktisk har publiserte saker - ingen hardkodede
  antakelser om innhold.
- `src/app/xl/template.tsx` gir en enkel, robust side-overgang (CSS-only
  fade/slide) ved hver navigasjon innenfor `/xl` - bevisst IKKE bygget på
  den eksperimentelle View Transitions-APIen, som har ujevn
  nettleserstøtte.
- Har en sak video (`ArticleVideo`), vises den første som en lydløs,
  loopende "ambient" video i toppbildet (`XlHeroVideo.tsx`), med en knapp
  for å skru på lyd - ellers vanlig statisk bilde.

Bygget som en helt isolert seksjon for å garantere at **ingenting i resten
av siden er endret**: egen CSS-fil (`src/app/xl/styles.css`, importeres kun
av `src/app/xl/layout.tsx`), egne komponenter (`src/components/xl/`), ingen
endringer i `tailwind.config.ts`, `globals.css` eller den delte
Header/Footer. `src/app/xl/layout.tsx` er ikke en ekte Next.js "root
layout" - den er en fullskjerms CSS-overlay (`fixed inset-0`) som visuelt
dekker den vanlige Header/Footer, nøstet inni den eksisterende rot-layouten.
Innholdet scroller i et eget element (`#xl-scroll`) siden overlayen bruker
`overflow-y-auto` - scroll-avhengige komponenter (`XlNav`, `ReadingProgress`)
lytter derfor på dette elementet, ikke på `window`.

Lenkes til fra "← Vanlig visning" (tilbake til `/`) i toppmenyen.

## Prosjektstruktur

```
prisma/schema.prisma       Datamodell (bruker, rolle, skoleår, sak, bidragsyter)
prisma/seed.ts              Førstegangsoppsett: første admin + skoleår
src/lib/auth.ts             NextAuth-konfigurasjon (Credentials + Feide)
src/lib/permissions.ts      Eneste sted rettigheter er definert (rollebasert)
src/lib/schoolYear.ts       Gjeldende skoleår, roster, rolleoppslag
src/app/                    Sider (forside, kategori, sak, arkiv, redaksjonen, dashbord)
src/app/api/                API-ruter (saker, brukere, skoleår, teaser)
src/app/xl/                 "WOW-utgaven" - isolert, eksperimentell visning (se over)
src/components/             Delte UI-komponenter
src/components/xl/          Komponenter som kun brukes av /xl
```
