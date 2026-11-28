# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Progetto
Sito per il corso di GPOI (Gestione Progetto e Organizzazione d'Impresa), scuola superiore: la **pagina dettaglio prodotto** del drone da ispezione **Falco X4** dell'azienda inventata **Volantis Robotics**. Contesto di prodotto (utenti, posizionamento, cosa non inventare) in `PRODUCT.md`.

Stack: HTML, CSS e JavaScript vanilla + three.js 0.187 (npm, `node_modules/`). Nessun framework, nessun build step, nessun test.
**Deve funzionare offline**: niente CDN né Google Fonts. I font Barlow e Barlow Semi Condensed sono in `assets/fonts/`.

## Comandi
- `npm start`: server statico su http://127.0.0.1:8137 (`python -m http.server 8137`). Serve un server perché i moduli ES non funzionano con `file://`. La porta 8000 su questo PC è occupata da un'altra app.
- `npm install`: ripristina `node_modules/three` se manca.

## Architettura
- `index.html`: tutta la pagina, 9 sezioni nell'ordine dello schema, con un'eccezione voluta: la sezione video («Il prototipo in azione») sta subito dopo l'hero 3D. Contiene l'import map (`three` → `./node_modules/three/build/three.module.js`, `three/addons/` → `./node_modules/three/examples/jsm/`), lo sprite delle icone SVG (`<symbol id="i-...">`, usate con `<use href="#i-...">`) e le tavole tecniche SVG.
- `css/style.css`: token su `:root` (palette "Ghiaccio industriale", ombre `--shadow-sm/md/lg` tinte d'inchiostro, font), poi un blocco per sezione. Solo tema chiaro.
- `js/viewer.js`: viewer three.js. Drone costruito in codice (nessun modello .glb), luce da studio (chiave con ombra VSM, riempimento, contorno, `RoomEnvironment`), pavimento con solo l'ombra + ombra di contatto, hotspot con `CSS2DRenderer`, varianti colore, zoom e reset animati, schermo intero. Si ferma quando non è visibile. Se manca WebGL mostra `[data-viewer-fallback]`.
- `js/main.js`: interfaccia. Sub-nav allo scroll, menu mobile, tab delle specifiche (generate dall'array `SPECS`), player del video (`assets/video/falco-x4-ispezione.mp4`), carosello, luce che segue il cursore (`.lit`), validazione del modulo preventivo (non invia dati).
- Collegamento tra i due script: dopo l'animazione iniziale `viewer.js` disegna il drone da più angolazioni con un secondo `WebGLRenderer` e lancia l'evento `falco:stills` (`detail.spec[]` per le immagini delle tab, `detail.video[]` per le copertine dei video). `main.js` lo ascolta e sostituisce le tavole SVG di riserva.
- I file da scaricare non esistono ancora.
- **Video** (`assets/video/falco-x4-ispezione.mp4` + copertina `.jpg`): animazione 3D di 12,5 s, 1920×1080, H.264, generata da `tools/registra-video.html` + `tools/registra-video.js` (strumento di lavoro, non fa parte del sito). La scena (turbina eolica, regia di camera e drone) è tutta in quel file. Il drone è una **copia** di quello di `viewer.js`: se cambi il drone nel viewer, aggiorna anche lì e registra di nuovo. Per rifare il video: `npm start`, apri http://127.0.0.1:8137/tools/registra-video.html in Chrome o Edge, premi "Registra e scarica MP4" e sostituisci i file in `assets/video/`. Usa WebCodecs e `mp4-muxer` (devDependency, caricato come script classico perché Python serve i `.mjs` come testo).
- **Niente link vuoti** (`href="#"`): un `<a>` solo se porta a una sezione vera della pagina. Il menu dell'header porta alle sezioni (link veri, con lo stesso `.roll`). Le voci senza destinazione (briciole, "Scarica", card prodotto, footer…) sono `span` con un'animazione al passaggio: `.roll` (testo che rotola, `data-text` uguale al testo, `.roll-host` per far partire l'animazione da tutto il blocco) oppure, nel footer, `.hover-line` (sottolineatura bianca dal centro).

## Progettazione del sito
Il file `ProgettazioneBiancoMarguccioVicari.drawio (1).svg` (nella root) è lo schema di riferimento per la struttura (sezioni e contenuti). Seguirlo, ma **ignorare le misure** (dimensioni, larghezze, altezze, pixel) indicate nel file.
È grande (~1,6 MB) e contiene l'XML di draw.io nell'attributo `content`: per leggerlo estrarre i testi con uno script, invece di aprirlo tutto.
Le decisioni di design della pagina (palette, luce, direzione) sono in `.impeccable/surfaces/index-html.md`.

## Lingua
Rispondere e scrivere i contenuti (testi del sito, commenti, commit, documentazione) in italiano.

## Skill di progetto
In `.claude/skills/` sono installate skill locali per il frontend: usarle quando il compito le riguarda.
- Design e UI: `impeccable`, `taste-skill`, `ui-ux-pro-max`, `ui-styling`, `design`, `design-system`, `brand`, `banner-design`
- Presentazioni HTML: `slides`
- Stile di codice minimale e review: `ponytail` (+ `ponytail-review`, `ponytail-audit`, `ponytail-debt`)

## Ambiente
Windows 11, PowerShell. Node, npm e Python sono installati. La cartella non è (ancora) un repository git.
Per vedere il drone in uno screenshot headless serve WebGL software: Chrome con `--headless=new --enable-unsafe-swiftshader --use-angle=swiftshader`.
