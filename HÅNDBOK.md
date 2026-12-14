# Håndbok for Stuanytt

Denne håndboken forklarer **hva appen kan gjøre**, skrevet for deg som
administrerer avisen - ikke for utviklere (det tekniske ligger i
`README.md`). Tanken er at hvis du en dag gir fra deg admin-tilgangen til
noen andre, kan de lese denne og forstå hele appen uten å måtte spørre
noen.

Be Claude om å oppdatere denne håndboken når dere legger til nye
funksjoner, og be om et sammendrag av mulighetene når som helst - bare si
"gi meg et sammendrag av appen" eller lignende.

## Hva er Stuanytt

En digital skoleavis for Haugenstua skole, bygget som en ekte
applikasjon (ikke bare en statisk nettside) med innlogging, roller,
redaksjonell arbeidsflyt og et arkiv som varer år etter år.

## Roller

Hver konto har én rolle **per skoleår** (samme konto kan ha ulik rolle
fra år til år):

| Rolle | Kan |
|---|---|
| **Admin** (lærer) | Alt Redaktør kan, pluss brukeradministrasjon og "Avslutt skoleår" |
| **Redaktør** | Godkjenne/avvise/publisere saker, se nyhetstips, redigere "Om oss", pluss alt andre roller kan |
| **Journalist / Fotograf / Grafisk designer / Sosiale medier-ansvarlig** | Opprette og redigere egne kladder |

Rettigheter følger alltid **rollen**, aldri en bestemt e-postadresse -
Admin-rollen kan fritt overføres til en annen konto.

## Redaksjonell arbeidsflyt

En sak går gjennom disse stegene:

1. **Kladd** - hvem som helst i redaksjonen kan opprette og redigere sine
   egne kladder under **Dashbord → Mine kladder → Ny sak**.
2. **Til godkjenning** - forfatteren trykker "Lagre og send til
   godkjenning". Saken kan ikke lenger redigeres av forfatteren alene.
3. **Publisert eller avvist** - en Redaktør/Admin ser saken under
   **Dashbord → Til godkjenning** og godkjenner (publiseres umiddelbart)
   eller avviser (med valgfri begrunnelse - saken går da tilbake til
   kladd hos forfatteren, som kan rette opp og sende inn på nytt).

Bidragsytere (byline) legges til på hver sak med navn + rolle. Dette
lagres som **tekst**, fryst på tidspunktet det legges til - så bylines i
arkivet forblir riktige selv om en konto senere deaktiveres.

## Innholdstyper på en sak

- Tittel, kategori (Nyheter/Reportasje/Intervju/Anmeldelse/Sport/Kultur/Ukas
  nyhet/Historiske nyheter/Konkurranse/Kronikk/Annerledesdager/Kryssord). Én
  hovedkategori styrer kategori-merket på saken, men saken kan i tillegg
  krysspubliseres under flere andre kategorier via "Vis også under" i
  redigeringsvisningen - saken dukker da opp på flere kategorisider uten å
  være kopiert. Kryssord-kategorien viser en egen fane på Konkurranse-siden
  (og omvendt), siden kryssord i praksis er en type konkurranse.
- Ingress (valgfri, kort ingress under tittelen)
- Teaser (valgfri, kort tekst brukt i grid/lenker - kan foreslås av AI, se under)
- Bilde (lim inn URL, eller last opp direkte - se "Bildeopplasting")
- Brødtekst med **rik tekstredigering**: fet, kursiv, punktlister,
  nummererte lister, lenker

## Offentlige sider

| Side | Innhold |
|---|---|
| Forside (`/`) | Toppsak + strekdelte "flere saker"-kolonner (avis-aktig layout), kun publiserte saker. Rett under toppsaken vises en stripe med aktiv avstemning og en "Tips oss"-lenke til `/send-inn` |
| Kategorisider (`/kategori/...`) | Alle publiserte saker i én kategori, inkludert saker krysspublisert via "Vis også under" |
| Enkeltartikkel (`/sak/...`) | Full sak med bilde/video, brødtekst (ingen byline vises offentlig) |
| Arkiv (`/arkiv`) | Alle publiserte saker, nyeste først |
| Redaksjonen (`/redaksjonen`) | Roller og medlemmer for gjeldende skoleår, med mulighet for å bla i tidligere års redaksjoner. **Elever vises aldri her** (se Personvern) |
| Om oss (`/om-oss`) | Fritekst-side om skolen/avisen, redigeres fra dashbordet |
| Send inn (`/send-inn`) | Offentlig skjema - elever/andre kan sende inn en tekst (Word/PDF) + bilder uten å logge inn. Se eget avsnitt under |
| Avstemning (`/avstemning`) | Offentlige avstemninger - alle kan stemme uten å logge inn. Se eget avsnitt under |
| Kryssord (`/kryssord`) | Interaktive kryssord - alle kan løse dem uten å logge inn. Se eget avsnitt under |
| Aktiviteter (`/aktiviteter`) | Fritidstilbud i nærområdet, gruppert etter kategori. Se eget avsnitt under |

Toppmenyen viser de mest brukte lenkene direkte (Forside, Nyheter, Sport,
Kultur, Arkiv, Send inn, Avstemning), mens sjeldnere brukte kategorier og
sider (Reportasje, Intervju, Anmeldelse, Ukas nyhet, Historiske nyheter,
Konkurranse, Kronikk, Annerledesdager, Kryssord, Redaksjonen, Om oss,
Aktiviteter) ligger under "Mer"-knappen, for å holde menyen på én linje.

### "Edition" - den eksperimentelle WOW-utgaven (`/xl`)

En helt egen, visuelt ambisiøs visning av forsiden og sakene, med samme
saker og avstemninger som resten av siden. Tanken er å vise hvor
spektakulær avisa *kunne* sett ut, uten å måtte velge bort dagens enkle,
raske og lett-leselige standarddesign. Etter en runde med tilbakemelding
("mer avis-lignende, men skikkelig rå") er v3 nå bygget rundt ekte
avis-formspråk - stor vignett/masthead med utgave og dato, skarpe kanter
fremfor avrundede web-kort, tynne regel-linjer mellom seksjoner, "stemplede"
kategorimerker, og én gjennomgående rød trykksverte-aksent - fremfor forrige
rundes roligere magasin-/gull-stil.

Noen bevisste, forskningsbaserte valg i designet:

- **Mørk forside, lys lesing.** Forsiden og sak-heltbildet er mørke og
  filmaktige for å vekke oppmerksomhet, men selve artikkelteksten vises på
  en lys, varm bakgrunn. Dette er ikke tilfeldig: tilgjengelig forskning
  (bl.a. Nielsen Norman Group sin gjennomgang av studier på mørk/lys
  modus) peker på at lys bakgrunn med mørk tekst gir bedre leseforståelse
  og mindre anstrengelse for lengre tekst enn mørk modus gjør - mens en
  mørk, dramatisk "scene" fungerer godt for forsiden, der man oppdager og
  blar, ikke leser lange avsnitt.
- **Ekte avis-vignett, med den faktiske logoen.** Forsiden åpner med en
  stor, trykt "masthead" - avisnavn, dato og en dobbel regel-linje - men
  bruker den *faktiske* Stuanytt-logoen (samme `logo.svg` som den vanlige
  siden) i stedet for en nytegnet wordmark, og footeren viser til og med
  det håndtegnede utkastet til logoen (`logo-sketch.jpg`) som et lite,
  "skjevt" bilde, som om det var tapet opp på en oppslagstavle. Dette var
  en bevisst korrigering etter at en tidlig versjon føltes for generisk
  "AI-laget" - å bruke de faktiske, særegne merkevare-elementene i stedet
  for oppfunnet typografi gjør at det ser ut som Stuanytt, ikke en
  tilfeldig avis-mal. Vignetten har også fått et ekte bilde av
  Haugenstua skole-bygget som bakgrunn (`public/xl/haugenstua-skole.jpg`).
  **Obs:** bildet Eirik sendte var allerede nedskalert til 1024×225 px av
  chat-appen før det nådde meg, så det er litt mykt/uskarpt når det
  strekkes til full skjermbredde på en stor skjerm. For et virkelig skarpt
  resultat trengs originalbildet (rett fra telefonen, ikke videresendt/
  komprimert via en chat-app) - send det gjerne som en vanlig fil/e-post
  i stedet for et skjermbilde eller en videresending.
- **Saker gruppert i tydelige kategori-seksjoner** (Nyheter, Sport, Kultur
  osv.), hver med egen farge og "Se alle »"-lenke til kategorisiden - i
  stedet for én lang, blandet strøm. Seksjonene genereres automatisk ut
  fra hvilke kategorier som faktisk har publiserte saker, så dette krever
  ingen koding når redaksjonen tar i bruk en ny kategori.
- **"Ny"-stempel.** Saker publisert siste døgn får et rødt "NY"-merke på
  bildet, som i en ekte løssalgsavis.
- **Video i sakens toppbilde.** Har en sak video liggende (lagt til via
  "Videoer" i sakskjemaet), vises den første videoen som en stillferdig,
  lydløs loop øverst i saken, med en tydelig "Skru på lyd"-knapp - i
  stedet for bare et statisk bilde.
- **Rå, trykksverte-aktig fargepalett.** Skarpe kanter (ingen avrundede
  kort), tynne regel-linjer, og én gjennomgående rød aksentfarge for
  kickere/regler/stempler - inspirert av klassisk avislayout, ikke en
  myk "appdesign"-stil.

Finnes kun på egen adresse (`/xl`) - det er **bevisst ingen lenke til den
fra den vanlige siden**, siden oppdraget var at den vanlige siden ikke
skulle endres i det hele tatt. Fra `/xl` kommer man tilbake til den vanlige
forsiden med "← Vanlig visning" øverst. Rent eksperimentelt - si fra om du
vil ha en synlig lenke til den fra vanlig-menyen, vil at den skal bli den
nye forsiden, eller vil fjerne den helt.

**Vedlikehold:** `/xl` viser bare det som allerede finnes i dashbordet -
saker, bilder, video, kategorier og avstemninger. Det er ingen egne
innstillinger eller tekster å redigere spesifikt for `/xl` - en ny lærer
som overtar redaksjonen trenger ikke å kunne noe ekstra for at denne
utgaven skal holde seg oppdatert, bare bruke dashbordet som vanlig.

## Dashbord (innlogget)

- **Mine kladder** - egne saker, uansett status
- **Til godkjenning** (Redaktør/Admin) - saker som venter på beslutning
- **Alle saker** (Redaktør/Admin) - alle publiserte saker, uansett forfatter - rediger hvem som helst sin publiserte sak herfra
- **Nyhetstips** (Redaktør/Admin) - se eget avsnitt under
- **Innsendinger** (Redaktør/Admin) - se eget avsnitt under
- **Avstemninger** (Redaktør/Admin) - se eget avsnitt under
- **Kryssord** (Redaktør/Admin) - se eget avsnitt under
- **Aktiviteter** (Redaktør/Admin) - se eget avsnitt under
- **Om oss-siden** (Redaktør/Admin) - rediger teksten på `/om-oss`
- **Brukere** (Admin) - opprette kontoer, endre rolle, deaktivere/reaktivere, sette "Elev"-merke, nullstille passord
- **Avslutt skoleår** (Admin) - opprette nye skoleår, sette hvilket som er gjeldende, og manuelt deaktivere kontoer (aldri automatisk)

## Innsending fra elever/andre (uten innlogging)

Hvem som helst kan gå til `/send-inn` (lenke i toppmenyen: "Send inn") og
sende en tekst pluss valgfrie bilder til redaksjonen - uten å ha en konto.
De fyller ut navn, valgfri e-post, en valgfri melding, laster opp
dokumentet sitt (Word/PDF/ODT) og eventuelt bilder.

Bidragene havner under **Dashbord → Innsendinger** (Redaktør/Admin), som
en enkel innboks - de blir **ikke** automatisk til en artikkel. Knappen
**"Lag kladd fra denne innsendingen"** oppretter en tom kladd og lar deg
velge hovedbilde blant de innsendte bildene (hvis noen), og tar deg rett
til redigeringsvisningen. Selve teksten limes inn manuelt fra det
opplastede dokumentet (åpnes med "Åpne dokument") - limes den inn fra
Word, bevares fet/kursiv/lister automatisk siden brødtekst-feltet er en
rik tekstredigerer. Knappen **"Rydd opp med AI"** ved siden av
brødteksten vasker språk og avsnitt uten å endre innholdet (samme
prinsipp og kostnad som "Foreslå teaser", se eget avsnitt under) - helt
valgfritt, så den innsendte teksten kan også bevares helt uendret. Hvert
bidrag kan i tillegg merkes "Lest", arkiveres, eller slettes permanent
(sletter da også de opplastede filene).

*(Krever et eget engangs-oppsett i Cloudinary utover vanlig
bildeopplasting - se README "Innsending fra elever". Uten dette viser
siden en tydelig melding om at innsending ikke er satt opp ennå.)*

## Avstemninger

Under **Dashbord → Avstemninger** (Redaktør/Admin) kan dere opprette en
avstemning: ett spørsmål + minst to svaralternativer (ett per linje).
Avstemningen dukker straks opp offentlig på `/avstemning` (lenke i
toppmenyen: "Avstemning"), der alle kan stemme uten å logge inn.

- Hver besøkende kan stemme **én gang per avstemning** - dette håndheves
  med en informasjonskapsel (cookie) i nettleseren, ikke innlogging. Rydder
  noen bevisst bort informasjonskapsler kan de stemme på nytt - et bevisst,
  billig kompromiss for en skoleavis, ikke en manipulasjonssikker løsning.
- Etter å ha stemt (eller hvis avstemningen er stengt) vises resultatene
  som stolper med stemmetall og prosent, i stedet for stemmeknappene.
- Dere kan **Steng**e en avstemning når den skal avsluttes (resultatene
  blir stående, men ingen kan stemme mer), eller **Slett**e den permanent.
- Ingen AI eller betalt tjeneste er involvert - avstemninger koster
  ingenting ekstra uansett hvor mange som stemmer.

## Kryssord

Under **Dashbord → Kryssord** (Redaktør/Admin) kan dere opprette
interaktive kryssord som besøkende løser direkte på siden - ingen
nedlasting, ingen PDF. De dukker opp offentlig på `/kryssord` (lenke
under "Mer" i toppmenyen, og som egen fane på Konkurranse-siden siden
kryssord i praksis er en type konkurranse).

- **Bygging:** hvert ord trenger et svar, en ledetråd, en rad og
  kolonne (0-indeksert) og en retning (vannrett/loddrett). Dere kan
  enten lime inn flere ord på én gang (ett per linje, format
  `ORD|LEDETRÅD|RAD|KOLONNE|A-eller-D`) eller legge dem til ett om
  gangen. En levende forhåndsvisning av rutenettet viser umiddelbart om
  to ord krysser hverandre feil (markeres rødt) - det må rettes før
  kryssordet kan opprettes.
- **Fasiten vises aldri til besøkende før de har løst det riktig.**
  Siden sender kun rutenettets *form* (hvilke ruter som er åpne) og
  ledetrådene til nettleseren - selve bokstavene sjekkes på serveren
  når noen trykker "Sjekk svar", og kun riktig/feil per rute sendes
  tilbake.
- Riktige ruter markeres grønne, feil ruter røde. Når alt er riktig
  vises en gratulasjonsmelding.
- Dere kan **Rediger**e et kryssord (endrer ord/ledetråder), **Steng**e
  det for nye forsøk, eller **Slett**e det permanent.
- Ingen AI eller betalt tjeneste er involvert - koster ingenting ekstra
  uansett hvor mange som løser det.

## Aktiviteter i nærområdet

Under **Dashbord → Aktiviteter** (Redaktør/Admin) legger dere inn
fritidstilbud - idrettslag, fritidsklubber, kultur- og bibliotektilbud
osv. Hvert tilbud har et navn, en kort beskrivelse (vises hos oss), en
valgfri aldersgruppe, en kategori, og en lenke til tilbudets egen
nettside.

Tilbudene vises offentlig på `/aktiviteter` (lenke i toppmenyen:
"Aktiviteter"), gruppert etter kategori (Idrett/Fritidsklubber/Kultur/
Bibliotek/Annet). Dette er **ikke** vanlige saker - det er en kuratert
liste med kort tekst og en "Les mer →"-lenke videre til tilbudets egen
side. Ingen fast oppdateringsfrekvens - legg til/fjern etter behov. Som
med avstemninger er dette ren databaselagring, ingen AI/betalt tjeneste,
så det koster ingenting ekstra.

## Nyhetstips - AI-agenten

Hver **torsdag** søker Claude (med nettsøk) etter troverdige nyheter fra
den siste uken - først lokale saker (Stovner/Østkanten i Oslo), deretter
store nasjonale nyheter. Forslagene dukker opp under **Dashbord →
Nyhetstips**, synlig kun for Redaktør/Admin.

Øverst på denne siden finnes også knappen **"Kjør søket nå"**, som gjør
akkurat det samme søket med en gang - nyttig hvis dere ikke vil vente til
torsdag, f.eks. for å teste eller for å hente ferske tips midt i uken.
Søket tar typisk et halvt minutt.

For hvert tips velger dere:

- **"Skriv utkast for meg"** - Claude skriver et førsteutkast med egne
  ord (aldri kopiert fra kilden), merket tydelig som AI-generert. Må
  alltid leses gjennom og faktasjekkes - går gjennom akkurat samme
  godkjenningsflyt som alt annet, ingenting publiseres automatisk.
- **"Jeg skriver selv"** - oppretter en tom kladd med forslaget som
  referanse i ingressen.
- **"Avvis"** - fjerner tipset.

*(Planlagt endring: dette skal fungere annerledes når elever - ikke bare
Admin/Redaktør - skal bruke det. Ikke bygget ennå, se `IDEAS.md`.)*

**Om kostnad:** Nyhetstips-søket og AI-utkast bruker Anthropics API
(Claude), som faktureres til kontoen som eier `ANTHROPIC_API_KEY` i
Vercels miljøvariabler (skolens/din egen konto - ikke Anthropic eller
Claude Code). Siden søket kun kjører én gang i uken, pluss noen få
"Skriv utkast for meg"-klikk, er kostnaden normalt lav (typisk noen få
kroner i måneden). Forbruk og fakturering kan følges på
console.anthropic.com.

## "Foreslå teaser"

I sakredigeringen kan man trykke "Foreslå teaser" for å få Claude til å
foreslå en kort, fengende teaser-tekst basert på tittel/ingress/brødtekst.
Kan be om nytt forslag eller skrive selv. Bruker samme `ANTHROPIC_API_KEY`
og fakturering som Nyhetstips-agenten over - hvert klikk er en liten,
rimelig API-forespørsel.

## Bildeopplasting

Bilder til saker og "Om oss" kan limes inn som URL, lastes opp direkte
(knapp i redigeringsvisningen), eller limes inn rett fra utklippstavlen
(Ctrl+V/Cmd+V i bilde-feltet etter "Kopier bilde" fra et nettsted) -
lagres hos Cloudinary. Bilder som erstattes eller fjernes slettes
automatisk fra lagringen. Bilder under 1200 piksler brede forstørres og
skjerpes automatisk med AI hos Cloudinary (e_upscale, 4x, maks 2400 px) ved
opplasting - én gang per bilde, aldri per visning. Feiler det, brukes
originalen og det vises en advarsel. Gjelder kun bilder lastet opp/limt inn
etter 29.10.2026 - eldre bilder må lastes opp på nytt for å bli skarpere.
Bilder lagt inn som URL fra et annet nettsted forstørres ikke.

## Videoopplasting

Hver sak kan ha **flere** valgfrie videoer (feltet under bildet i
redigeringsvisningen - "Legg til video" for å laste opp enda en).
Videoene lastes opp direkte fra nettleseren til Cloudinary (samme oppsett
som /send-inn) og vises etter hverandre, med avspillingskontroller, under
bildet på artikkelsiden. Maks 50 MB per video - grensen finnes fordi hver
visning trekker båndbredde fra Cloudinary-gratiskvoten. Videoer som
fjernes, erstattes eller hører til en slettet sak slettes automatisk.

Avstemninger kan også ha én valgfri video (velges når avstemningen
opprettes), som vises over svaralternativene. Samme 50 MB-grense, og
videoen slettes når avstemningen slettes.

Huk av **«Uten lyd»** under videoen (saker og avstemninger) for å spille
den uten lyd for leserne. Lyden slås av igjen med en gang om noen prøver
å skru den på.

## Personvern - viktige prinsipper

- **Minst mulig personopplysninger skal være offentlig synlig som
  standard.**
- Kontoer har et **"Elev"-merke**, uavhengig av rolle. Elev-merkede
  kontoer vises **aldri** på den offentlige Redaksjonen-siden. Nye
  kontoer er elev som standard - en Admin må aktivt fjerne merket for at
  noen skal vises offentlig (f.eks. lærere).
- Byline (navn+rolle for bidragsytere) vises **ikke lenger offentlig**
  på publiserte saker (fjernet 2026-10-22, på Eiriks ønske). Bidragsytere
  registreres fortsatt internt i redigeringsvisningen ("Bidragsytere") og
  vises for Redaktør/Admin i godkjenningskøen - kun selve den offentlige
  visningen er fjernet.
- Deaktiverte kontoer beholdes (ikke slettet) for å bevare historikk -
  et bevisst valg.

## Skoleår og kontoer

- Hver rolletildeling er knyttet til et skoleår (f.eks. "2026/2027").
- Kontoer **deaktiveres aldri automatisk** - alltid en bevisst handling
  under "Avslutt skoleår".
- En deaktivert konto kan reaktiveres og få ny rolle om personen kommer
  tilbake.
- **I dag opprettes kun lærer-/adminkontoer manuelt av Admin.**
  Elevkontoer er forberedt i datamodellen, men selve opprettingsflyten
  for elever er ikke bygget som noe eget ennå - elevkontoer opprettes på
  samme måte som lærerkontoer (Brukere → Opprett ny konto), bare med
  "Elev"-merket satt.

## Innlogging

E-post/passord fungerer fra dag én. Feide er forberedt i koden, men
**ikke aktivert** før skolen har godkjent en Feide-klient - se README
"Feide".

## Å gi fra seg admin-tilgangen

1. Opprett en ny konto for etterfølgeren under **Brukere** (rolle:
   Admin).
2. Gi dem passordet/be dem logge inn og bytte det selv (ingen
   "glemt passord"-flyt finnes ennå - Admin må nullstille passord manuelt
   ved behov, under **Brukere**).
3. Din egen konto kan enten beholde Admin-rollen (flere admins er greit),
   eller du kan endre din egen rolle/deaktivere kontoen din når du er
   klar for det.
4. Pek dem til denne håndboken.

## Teknisk (kort - se README.md for detaljer)

Next.js + Prisma/PostgreSQL (Neon) + NextAuth + Tailwind, driftet på
Vercel. Kildekoden ligger i dette repoet
(`krusegull/Skoleavis`). `IDEAS.md` samler idéer som ikke er bygget ennå.
