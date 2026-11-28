# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
HTML, CSS, JavaScript vanilla + three.js 0.187 (npm, `node_modules/`, caricato con import map). Nessun framework, nessun build step. Server locale statico (`python -m http.server`).

## Users
Tecnici e responsabili di manutenzione in aziende industriali (energia, infrastrutture, edilizia, impianti). Valutano un drone per le ispezioni: confrontano specifiche, scaricano schede tecniche, chiedono un preventivo. Arrivano sulla pagina con un problema concreto (ispezioni lente, costose o pericolose) e vogliono capire in fretta se Falco X4 lo risolve.

## Product Purpose
Volantis Robotics è un'azienda (inventata, progetto scolastico GPOI) che fa droni, umanoidi e controllori. Il sito è la **pagina dettaglio prodotto** del drone **Falco X4**. Successo = il visitatore capisce cosa fa il drone, trova le specifiche e i documenti, e clicca "Richiedi preventivo".

## Positioning
Falco X4 è un drone da ispezione industriale (inventato, scelto da noi): ponti, linee elettriche, pale eoliche, tetti e impianti. Il punto di forza è il payload intercambiabile da 2 kg (termocamera, LiDAR, camera zoom) su un drone che vola anche sotto la pioggia (IP55) per 45 minuti, fino a 8 km. Così un solo drone fa più tipi di ispezione e non si ferma col maltempo.

## Operating Context
Pagina vista dal sito aziendale, su desktop in ufficio e su telefono in campo. Il visitatore confronta più fornitori, condivide la scheda tecnica con il team e porta il preventivo al responsabile acquisti.

## Capabilities and Constraints
- Struttura fissata dallo schema `ProgettazioneBiancoMarguccioVicari.drawio (1).svg`: 9 sezioni (header + sub-nav, hero + viewer 3D, panoramica, specifiche a tab, video, risorse, prodotti correlati, CTA, footer). Le misure dello schema non sono vincolanti.
- **Deve funzionare offline**: niente CDN, niente Google Fonts, niente risorse remote. Font Barlow e Barlow Semi Condensed in locale (`assets/fonts/`).
- Viewer 3D del drone fatto in codice con three.js (nessun modello .glb).
- Video: non esistono ancora. Player finto pronto per i file veri.
- Download: i file (PDF, STEP, STL) non esistono. I link puntano a `#`.
- Contenuti in italiano.

## Brand Commitments
Nomi: **Volantis Robotics** (azienda), **Falco X4** (drone). Specifiche dallo schema: 45 min autonomia, 2 kg payload, 8 km portata, IP55, peso 1,2 kg, connettività 5G / Wi-Fi.

## Evidence on Hand
Nessuna foto, video, cliente, testimonianza o certificazione reale. Non inventare clienti, recensioni, premi o numeri di vendita.

## Product Principles
1. Prima i dati: specifiche e documenti sempre a un click.
2. Il drone si vede e si tocca: il viewer 3D è la prova del prodotto.
3. Un'azione principale: "Richiedi preventivo".
4. Serietà industriale, niente promesse vaghe.
