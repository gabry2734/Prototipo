---
name: Volantis Robotics · Falco X4
description: Scheda tecnica da studio fotografico per un drone da ispezione industriale.
colors:
  bg: "#F3F5F7"
  surface: "#FFFFFF"
  border: "#DCE1E7"
  border-strong: "#C5CDD6"
  ink: "#0E1726"
  ink-2: "#5B6B7F"
  accent: "#FF5A1F"
  accent-ink: "#C2410C"
  accent-soft: "rgb(255 90 31 / 0.12)"
  night: "#0B1220"
  night-2: "#B9C4D2"
  night-line: "rgb(185 196 210 / 0.16)"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, Barlow, system-ui, sans-serif"
    fontSize: "clamp(4rem, 10vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow Semi Condensed, Barlow, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.2vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Barlow Semi Condensed, Barlow, system-ui, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Barlow Semi Condensed, Barlow, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 4.4vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  body-lead:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.15rem, 1.6vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    lineHeight: 1.6
  label-button:
    fontFamily: "Barlow Semi Condensed, Barlow, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.01em"
rounded:
  radius: "6px"
  radius-lg: "10px"
  round: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  gutter: "16px"
  gutter-wide: "32px"
  section-y: "clamp(4.5rem, 9vw, 8rem)"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.label-button}"
    rounded: "{rounded.radius}"
    padding: "0 24px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "#FF6A33"
    textColor: "{colors.ink}"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label-button}"
    rounded: "{rounded.radius}"
    padding: "0 24px"
    height: "50px"
  button-sm:
    typography: "{typography.label-button}"
    rounded: "{rounded.radius}"
    padding: "0 16px"
    height: "40px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    size: "44px"
  icon-button-line:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    size: "44px"
  nav-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.body}"
    rounded: "{rounded.radius}"
    padding: "8px 12px"
  nav-link-hover:
    textColor: "{colors.ink}"
  tab:
    textColor: "{colors.ink-2}"
    typography: "{typography.label-button}"
    padding: "14px 18px"
  tab-active:
    textColor: "{colors.ink}"
  card-file:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius-lg}"
    padding: "22px"
  card-product:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius-lg}"
    padding: "16px 16px 22px"
  stat-tile:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.radius-lg}"
    padding: "20px 22px"
  field-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.radius}"
    padding: "0 14px"
    height: "48px"
  hotspot-label:
    backgroundColor: "rgb(255 255 255 / 0.92)"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.radius}"
    padding: "6px 12px"
  variant-swatch:
    rounded: "{rounded.round}"
    size: "26px"
  viewer-controls:
    backgroundColor: "rgb(255 255 255 / 0.78)"
    rounded: "{rounded.radius-lg}"
    padding: "8px 8px 8px 14px"
---

# Design System: Volantis Robotics · Falco X4

## Overview

**Creative North Star: "La scheda tecnica illuminata da studio"**

Il mondo si chiama *Ghiaccio industriale*. La pagina è un rapporto di ispezione stampato su carta fredda: il drone sta su un fondale fotografico infinito, chiaro e senza orizzonte, e ogni dato è annotato come su una tavola tecnica, con linee di richiamo, tacche di misura e punti. Il colore viene quasi tutto dall'inchiostro blu-notte e dall'acciaio; l'arancio segnale è la penna dell'ispettore, non una vernice.

La densità è quella di un documento tecnico ben impaginato: molto bianco, testo in colonne corte (26–46rem), numeri grandi e condensati, superfici bianche con bordo da 1px e ombre lunghe e morbide tinte d'inchiostro. La profondità esiste ma resta misurata: le carte si sollevano di pochi pixel al passaggio del mouse, il viewer 3D ha una luce da studio a tre punti con un'ombra di contatto morbida. Chiudono la pagina due fasce scure (*notte*) per CTA e footer, l'unico cambio di tono.

Il sistema rifiuta il template "hero diviso + riga di card con icone": i contenuti stanno su fondale, righello, tavole al tratto e tabelle, non su griglie di icone decorative.

**Key Characteristics:**
- Fondale da studio chiaro con drone 3D come prova del prodotto.
- Arancio segnale solo come segno d'ispezione: richiami, tacche, punti, sottolineature attive, CTA primaria.
- Barlow Semi Condensed per titoli, numeri ed etichette d'azione; Barlow per il testo.
- Bordi da 1px, angoli piccoli (6px / 10px), ombre d'inchiostro lunghe e sfocate.
- Illustrazioni come tavole tecniche al tratto, mai icone piene o emoji.
- Una sola curva di movimento, morbida in uscita.

## Colors

Una palette fredda e quasi monocroma (grigi-azzurro tinti dall'inchiostro) con un unico accento caldo usato come segno.

### Primary
- **Arancio segnale** (`accent`): il segno dell'ispezione. Riempie solo il bottone primario "Richiedi preventivo" (con testo `ink`), il punto centrale degli hotspot e l'hover del tasto play; altrove è linea: richiami degli hotspot (1.5px), tacche del righello (2px × 16px), sottolineatura di tab e sub-nav attivi (2px), segni `mark` nelle tavole SVG. È anche il colore del LED posteriore e dei dettagli del drone 3D.
- **Arancio inchiostro** (`accent-ink`): la versione leggibile dell'arancio su bianco. Per testo e link d'azione (`link-arrow`, "Scarica", "Mostra tutte"), etichette testuali nelle tavole, anello di focus da tastiera (2px, offset 3px).
- **Velo arancio** (`accent-soft`): alone di focus dei campi (3px), colore di selezione del testo.

### Neutral
- **Ghiaccio** (`bg`): fondo pagina, interno delle stat, sfondo delle miniature nei prodotti correlati, corpo del foglio "file".
- **Bianco superficie** (`surface`): header, carte, pannello specifiche, form del preventivo, etichette sopra il fondale.
- **Bordo** (`border`): tutti i filetti da 1px (header, carte, righe di tabella, tab), griglia delle tavole SVG.
- **Bordo forte** (`border-strong`): contorno di bottoni ghost, icon-button a linea, campi del form, foglio "file"; colore della scrollbar.
- **Inchiostro** (`ink`): testo principale, titoli, tratto delle tavole, tinta di tutte le ombre (`rgb(14 23 38 / …)`), ombra a terra del drone.
- **Acciaio** (`ink-2`): testo secondario, lead, etichette dei dati, link di navigazione a riposo, bracci e dischi delle tavole, tratteggi.
- **Notte** (`night`): fondo di CTA finale e footer.
- **Nebbia notturna** (`night-2`): testo secondario su notte.
- **Filetto notturno** (`night-line`): bordi e tacche del righello su notte.

### Named Rules
**La regola del segno d'ispezione.** L'arancio è un segno, non una superficie. Pieno solo nel bottone primario, nei punti hotspot e nell'hover del play; in tutti gli altri casi è una linea di 1.5–2px, una tacca o un testo in `accent-ink`. Nessun fondo di sezione, card o badge arancio.

**La regola dell'inchiostro sull'arancio.** Sul riempimento arancio il testo è `ink`, mai bianco. Il testo arancio su fondo chiaro usa sempre `accent-ink`, mai `accent`.

**La regola dell'ombra tinta.** Il nero puro non esiste sulle superfici chiare: ombre, velature e hover (`rgb(14 23 38 / 0.05–0.06)`) sono tinte d'inchiostro.

## Typography

**Display Font:** Barlow Semi Condensed (con Barlow, system-ui), pesi 500/600/700, file woff2 locali
**Body Font:** Barlow (con system-ui, -apple-system, Segoe UI), pesi 400/500/600, file woff2 locali

**Character:** Un grottesco industriale da targa e da cartellino tecnico: la versione semi-condensata dà ai titoli e ai numeri la compattezza di una scheda dati, la versione normale tiene il testo calmo e leggibile.

### Hierarchy
- **Display** (700, clamp 4–6rem, interlinea 0.92, -0.025em): solo il nome del prodotto nell'hero.
- **Headline** (600, clamp 2.1–3.25rem, 1.05, -0.01em): titoli di sezione (h2). In CTA sale a clamp 2.4–4rem, interlinea 1.
- **Title** (600, 1.6rem, 1.15): h3, nomi di file e prodotti (1.3–1.5rem), caption delle tabelle (1.5rem), titoli delle feature (clamp 1.8–2.4rem).
- **Numeral** (600, clamp 2.4–3.5rem, -0.02em, cifre tabellari): i valori del righello; le stat usano la stessa voce a clamp 2–2.75rem con unità a 0.5em in `ink-2`.
- **Body lead** (400, clamp 1.15–1.3rem, 1.45): sottotitolo hero e lead di sezione (1.2rem), in `ink-2`.
- **Body** (400, 1.0625rem, 1.6): testo corrente, con `text-wrap: pretty`; colonne di 30–46rem.
- **Label** (500, 0.95rem): etichette dei campi, termini del righello, nome della variante, briciole.
- **Label button** (600, 1.125rem, +0.01em): bottoni, tab (1.15rem), voci del pager, testo dei richiami degli hotspot (1rem).

### Named Rules
**La regola dei numeri condensati.** Ogni dato misurabile (autonomia, payload, durate, pesi file, valori di tabella) usa cifre tabellari; i numeri da mostrare in grande usano Barlow Semi Condensed.

**La regola dei titoli bilanciati.** Titoli h1–h3 sempre con `text-wrap: balance` e tracking leggermente negativo; nessun titolo in maiuscolo spaziato.

## Layout

Contenitore unico `wrap` largo al massimo 1240px con margine laterale di 16px (32px da 720px in su). Le sezioni respirano con un ritmo verticale fluido (`section-y`); la panoramica e le risorse lo riducono (×0.7, ×0.8). La spaziatura interna segue passi di 4/8/12/16/24/32px.

L'hero è una griglia a strati nello stesso riquadro: fondale da studio (min 560px, fino a 80vh o 800px), testo a sinistra in alto, canvas 3D a tutta larghezza, barra dei comandi in basso al centro. Sotto i 900px gli strati diventano una pila: testo, canvas (min 340px, 62vw), comandi.

Composizioni ricorrenti: feature a due colonne asimmetriche (1.15fr / 1fr) alternate; pannello specifiche 1fr / 1.25fr con stat su tre colonne; player 2.6fr / 1fr; risorse su griglia 3→2→1; carosello dei correlati a 3→2→84% con scroll-snap. Header alto 68px; sub-nav fissa di 60px che scende dall'alto dopo l'hero.

Breakpoint osservati: 480, 560, 600, 720, 800, 860, 900px (tutti desktop-first con `max-width: N-1px`, tranne il gutter a 720px).

## Elevation & Depth

Sistema ibrido: superfici bianche separate da filetti da 1px e da una scala di tre ombre d'inchiostro, offset verso il basso, sfocate e lunghe (più strati con spread negativo). A riposo le carte stanno su `shadow-sm`; al passaggio salgono a `shadow-md` o `shadow-lg` con una traslazione di 1–3px. I pannelli sopra il fondale (barra comandi, sub-nav) usano vetro chiaro: bianco al 78–84% con `backdrop-filter: blur(10–14px)`.

Sulle superfici notte l'ombra del form preventivo diventa nera e profonda (`0 30px 70px -20px rgb(0 0 0 / 0.55)`), l'unico caso in cui l'inchiostro non basta.

Le carte con classe `lit` (file, prodotti, media delle feature, stat) hanno una luce che segue il cursore: un alone radiale arancio al 7.5% di 320px, solo su dispositivi con hover e senza movimento ridotto.

### Shadow Vocabulary
- **Appoggio** (`box-shadow: 0 1px 2px rgb(14 23 38 / 0.06), 0 3px 8px -2px rgb(14 23 38 / 0.08)`): bottoni, icon-button a linea, carte a riposo, etichette degli hotspot.
- **Sospeso** (`box-shadow: 0 2px 4px rgb(14 23 38 / 0.04), 0 14px 28px -10px rgb(14 23 38 / 0.12), 0 30px 60px -30px rgb(14 23 38 / 0.16)`): barra comandi del viewer, media delle feature, sub-nav visibile, hover dei bottoni ghost e delle miniature.
- **Sollevato** (`box-shadow: 0 4px 10px rgb(14 23 38 / 0.05), 0 26px 44px -14px rgb(14 23 38 / 0.18), 0 56px 90px -36px rgb(14 23 38 / 0.22)`): hover delle carte file e prodotto, schermo del player, menu mobile aperto.
- **Bagliore segnale** (`box-shadow: 0 6px 18px -4px rgb(255 90 31 / 0.45)`): si aggiunge all'appoggio solo sull'hover/focus del bottone primario e del play.

### Named Rules
**La regola del sollevamento misurato.** Le superfici sono ferme a riposo; l'ombra cresce di un gradino solo come risposta a hover o focus, sempre insieme a uno spostamento verticale di 1–3px, mai di più.

## Shapes

Forme da strumento di misura: angoli piccoli e costanti, bordi sottili. 6px (`radius`) per controlli, bottoni, campi, link di navigazione ed etichette; 10px (`radius-lg`) per contenitori (carte, pannelli, barra comandi, schermo del player, stat). Il cerchio (`round`) è riservato a ciò che è un punto: hotspot, campioni colore, tasto play. Dettagli minori a 3–4px (foglio del formato file, miniature video, anello di focus). Tutti i bordi sono da 1px; le linee di segno sono da 1.5px (richiami) o 2px (tacche, sottolineature attive).

Silhouette ricorrenti: il **righello** (filetto in `ink-2` con tacche ogni 12px e tacca arancio d'inizio dato, ripetuto in cima alla CTA su notte); il **foglio con angolo piegato** delle risorse (46 × 58px, piega di 12px, righe di testo simulate, sigla del formato in basso).

## Components

### Buttons
Tattili ma composti: si alzano di un pixel e si accendono, non rimbalzano.
- **Shape:** angoli piccoli (6px), altezza 50px (40px nella variante piccola), voce Barlow Semi Condensed 600.
- **Primary:** fondo arancio segnale, testo inchiostro, ombra d'appoggio, padding orizzontale 24px. Una sola azione principale per vista: "Richiedi preventivo".
- **Hover / Focus:** hover a `#FF6A33` con bagliore segnale e `translateY(-1px)`; active torna a terra; focus mostra il bagliore oltre all'anello `accent-ink`. Transizioni: trasformazione e ombra .35s con `ease-out`, colori .2s.
- **Ghost:** fondo bianco, bordo `border-strong`, ombra d'appoggio; in hover il bordo diventa inchiostro e l'ombra sale a "sospeso".
- **Disabilitato:** opacità .55, cursore di attesa, nessuna traslazione.
- **Link d'azione:** testo `accent-ink` 600 con freccia che scorre di 4px in hover e sottolineatura da 1px a offset 0.22em.

### Icon buttons
- **Style:** 44 × 44px, angoli 6px, icona SVG a tratto 1.5px da 20px, colore inchiostro. Trasparente con velo d'inchiostro al 6% in hover (comandi del viewer, cerca, menu).
- **A linea:** fondo bianco, bordo `border-strong`, ombra d'appoggio; bordo inchiostro in hover (frecce del carosello). Disabilitato a opacità .35.

### Chips (campioni variante)
- **Style:** cerchi da 26px con il colore della scocca, bordo inchiostro al 18%, ombra interna in basso che li fa sembrare tappi verniciati.
- **State:** hover scala 1.1; attivo con anello doppio (3px bianco + 1.5px inchiostro). Gruppo `radiogroup` con frecce da tastiera; il nome della variante è scritto accanto.

### Tabs
- **Style:** voce Barlow Semi Condensed 600 a 1.15rem in `ink-2`, padding 14 × 18px, su un filetto inferiore da 1px; scorrono in orizzontale senza scrollbar.
- **State:** hover e selezionato in inchiostro; il selezionato ha una sottolineatura arancio da 2px che si apre da `scaleX(0)` a `1` in .4s. Le righe extra della tabella entrano con un piccolo scivolamento di 4px.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** bianco; le stat usano `bg` come fondo.
- **Shadow Strategy:** appoggio a riposo, sollevato in hover con `translateY(-3px)` in .45s (file e prodotti); miniature video a -2px e "sospeso".
- **Border:** 1px `border`, che diventa `border-strong` in hover (file) o inchiostro quando l'elemento è attivo (miniatura video).
- **Internal Padding:** 22px (file), 16/22px (prodotti), 20/22px (stat), clamp 12–24px (media delle feature).
- **File:** foglio con angolo piegato a sinistra su tre righe, nome in voce title, meta in `ink-2` con cifre tabellari, link di download in `accent-ink` con icona da 18px.

### Inputs / Fields
- **Style:** altezza 48px, padding 14px, bordo 1px `border-strong`, angoli 6px, fondo bianco; etichetta sopra in voce label. La select ha una chevron SVG a tratto in `ink-2`.
- **Focus:** bordo inchiostro e alone `accent-soft` di 3px; nessun outline nativo.
- **Hover:** bordo `ink-2`.
- **Error:** bordo e testo `#B42318` con alone al 12%.

### Navigation
- **Header:** bianco, alto 68px, filetto inferiore. Link in Barlow 500 `ink-2`, padding 8 × 12px, velo d'inchiostro al 5% e testo inchiostro in hover. Sotto i 900px diventa un pannello a tendina che scende di 8px con ombra "sollevato" e voci separate da filetti.
- **Sub-nav:** barra di vetro chiaro fissa, scende dall'alto in .5s dopo l'hero; voce attiva in inchiostro con sottolineatura arancio da 2px; contiene il nome del prodotto e un bottone primario piccolo.
- **Footer:** su notte, testo `night-2`, titoli bianchi, link bianchi sottolineati in hover, focus arancio.

### Righello dei dati (signature)
Lista di quattro dati su un filetto `ink-2` con tacche ogni 12px; ogni dato ha una tacca arancio verticale (2 × 16px) sopra di sé. Termine in voce label `ink-2`, valore in voce numeral inchiostro con unità in Barlow Semi Condensed 500 `ink-2`. Sotto i 600px passa a due colonne e solo la prima riga conserva le tacche.

### Hotspot con linea di richiamo (signature)
Punto bianco da 28px con nucleo arancio da 10px e un anello arancio che pulsa (2.4s, sfasato di 1.2s tra hotspot alterni). L'etichetta bianca al 92% (bordo 1px, ombra d'appoggio, angoli 6px) è collegata da una linea arancio a gomito: tratto orizzontale di 34px più tratto inclinato a 40°, specchiato per gli hotspot a sinistra. In hover, al tocco o al focus l'etichetta si allarga (padding 10 × 14px, ombra "sospeso") e mostra la descrizione. Gli hotspot seguono il drone mentre ruota e si nascondono quando il punto è dietro la scocca; sotto i 600px resta solo il punto finché non lo si tocca.

### Tavole tecniche al tratto (signature)
Illustrazioni SVG come disegni d'ispezione: griglia di fondo in `border` a opacità .7; disegno (`ink`) a tratto 1.5px con estremità arrotondate e senza riempimento; bracci a 7px in `ink-2`; dischi delle eliche tratteggiati 3/5 in `ink-2`; pale a 3.5px; tratteggi di sezione a 1px in `ink-2` al 55%. I segni (`mark`) sono arancio a 1.5px, con punti pieni, percorsi tratteggiati 6/6 e testi in Barlow Semi Condensed 600 14px in `accent-ink`.

### Viewer 3D da studio (signature)
- **Fondale:** gradiente radiale bianco centrato al 64% / 44% sopra un gradiente verticale `#E9EDF1 → #F6F7F9 → #EEF1F4`; canvas trasparente, così il fondale è CSS.
- **Render:** tone mapping ACES Filmic, esposizione 1.0, ambiente `RoomEnvironment` filtrato (PMREM, sfocatura 0.04), ombre VSM.
- **Luci a tre punti:** chiave bianca dall'alto (intensità 2.4, ombra 2048px con raggio 18), riempimento caldo `#FFF1E8` (0.55) di lato, controluce freddo `#CFE0FF` (2.2) da dietro.
- **Terra:** solo ombra (`ShadowMaterial` inchiostro al 7%, chiave quasi verticale) più un'ombra di contatto radiale inchiostro, la più visibile (opacità 0.2–0.62), che si allarga e sfuma con la quota del drone.
- **Materiali:** scocca `MeshPhysicalMaterial` (rugosità .42, clearcoat .6); telaio opaco (rugosità .55, metallo .2); metallo `#3A424D` (rugosità .3, metallo .85); vetro della camera `#0A0E15` con clearcoat 1; eliche `#1C222B`; LED anteriore bianco e posteriore arancio emissivi a 2.5.
- **Varianti:** Bianco ghiaccio (scocca `#E7EBEF`, telaio `#2A313B`, dettagli arancio), Grafite (`#2E3540`, `#171B21`, dettagli arancio), Arancio segnale (`#FF5A1F`, `#232A33`, dettagli inchiostro). Il cambio è un'interpolazione di colore di 450ms.
- **Camera:** prospettiva con FOV 30° (34° sotto i 600px); movimenti di orbita e zoom in 700ms.
- **Entrata:** in 1.9s il drone sale dal suolo, le eliche accelerano da 4 a 26 rad/s e l'ombra si stringe; poi un lieve ondeggiamento continuo. Tutte le animazioni usano la curva esponenziale `1 − 2^(−10p)`.

## Do's and Don'ts

### Do:
- **Do** usare l'arancio segnale come segno: linee da 1.5px, tacche da 2px, punti, sottolineature attive e la sola CTA primaria piena.
- **Do** scrivere il testo arancio su fondo chiaro in `accent-ink` e il testo sul bottone arancio in `ink`.
- **Do** tingere ogni ombra e velo di hover con l'inchiostro (`rgb(14 23 38 / …)`) e usare la scala appoggio → sospeso → sollevato.
- **Do** separare le superfici con filetti da 1px e tenere gli angoli a 6px per i controlli e 10px per i contenitori.
- **Do** mettere i numeri in Barlow Semi Condensed con cifre tabellari.
- **Do** disegnare illustrazioni e icone come tavole al tratto SVG (1.5px, estremità arrotondate).
- **Do** animare con la sola curva `ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`): colori in .2s, trasformazioni e ombre in .35–.45s, e azzerare tutto con `prefers-reduced-motion`.
- **Do** caricare i font da file locali: il sito deve funzionare offline.

### Don't:
- **Don't** usare l'arancio come fondo di sezioni, card, badge o campiture decorative.
- **Don't** costruire sezioni come "hero diviso + riga di card con icone".
- **Don't** usare ombre nere sulle superfici chiare, né ombre dure senza sfocatura.
- **Don't** sollevare un elemento di più di 3px o farlo rimbalzare.
- **Don't** usare icone piene, icon font o emoji: solo SVG a tratto.
- **Don't** usare il cerchio per contenitori o bottoni testuali: è riservato a punti, campioni e play.
- **Don't** introdurre un secondo colore d'accento.
