# Falco X4

Pagina prodotto con viewer 3D interattivo per un drone da ispezione industriale. Il drone e l'azienda, Volantis Robotics, sono inventati: è un progetto scolastico per il corso di GPOI (Gestione Progetto e Organizzazione d'Impresa).

![La pagina di Falco X4 con il drone 3D e i punti informativi](docs/anteprima.jpg)

## Cosa c'è nella pagina

- **Drone 3D costruito in codice** con three.js, senza modelli importati: si ruota, si ingrandisce, cambia colore e ha punti informativi cliccabili.
- **Video dimostrativo**: un'animazione 3D del drone che ispeziona una turbina eolica.
- **Specifiche tecniche** divise in schede, navigabili anche da tastiera.
- **Modulo per il preventivo** con controllo dei campi. È dimostrativo: non invia dati.
- **Layout responsive** e animazioni ridotte per chi le disattiva nel sistema.

## Tecnologie

HTML, CSS, JavaScript e [three.js](https://threejs.org/). Nessun framework e nessun passaggio di build. Font e librerie sono in locale, quindi dopo l'installazione la pagina funziona anche offline.

## Come avviarlo

Servono [Node.js](https://nodejs.org/) e [Python](https://www.python.org/).

```bash
git clone https://github.com/gabry2734/Prototipo.git
cd Prototipo
npm install
npm start
```

Poi apri <http://127.0.0.1:8137>. Aprire `index.html` con un doppio clic non basta: i moduli JavaScript funzionano solo attraverso un server.

## Struttura

| Percorso | Contenuto |
|---|---|
| `index.html` | La pagina |
| `css/style.css` | Stili |
| `js/viewer.js` | Drone e scena 3D |
| `js/main.js` | Menu, schede, video, carosello e modulo |
| `assets/` | Font, video e icona |
| `tools/` | Strumento usato per registrare il video |
| `Progettazione….svg` | Schema iniziale della pagina, fatto con draw.io |

## Autore

Gabriele Bianco · [getgabriele.it](https://www.getgabriele.it/it/)
