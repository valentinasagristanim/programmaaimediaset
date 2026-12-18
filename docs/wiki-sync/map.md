# Mappa di Programma AI Mediaset

Reviewed against `main` on 2026-12-18. If something does not match the code, the code wins:
update this file.

<!-- The first thing the /mf flow reads before every task. The team keeps it, in the same PR as the
     change that affects it. It is a map, not a manual: business detail goes in rules-<topic>.md and
     architecture detail in docs/architecture/. Full paths from the repo root, in backticks:
     `node <mf skill>/scripts/mf.mjs rules-check` checks that they exist.
     No personal data, secrets, URLs or configuration values that change per environment.
     Everything in the project language (project.yml → language), headings and labels included. -->

## Cos'è
Pagina web statica con l'agenda del Workshop di Intelligenza Artificiale Generativa di Mediaset
(Cologno Monzese, 18 settembre 2025): sessioni, durate, relatori e link alla guida "Prompting
efficace" in PDF. Un secondo tab offre il gioco Snake. Serve ai partecipanti dell'evento. Non ha
backend, login né dati degli utenti.
Stack: un solo file HTML con CSS e JavaScript incorporati, nessuna build e nessuna dipendenza da installare.

## Struttura
| Percorso | Contenuto |
|---|---|
| `index.html` | L'intera pagina: stili, intestazione, agenda e footer |
| `tests/smoke.test.mjs` | Smoke test della pagina con il test runner di Node (`node --test`) |
| `tests/deploy-workflow.test.mjs` | Controlli sul workflow di pubblicazione |
| `tests/snake-tab.test.mjs` | Controlli sui tab Agenda e Snake |
| `.github/workflows/deploy-pages.yml` | Test a ogni PR e pubblicazione su GitHub Pages dopo il merge su `main` |
| `.media-foundry/project.yml` | Configurazione di MediaFoundry |
| `docs/wiki-sync/` | Questa mappa e l'indice delle regole di business |
| `docs/technical-debt.md` | Debito tecnico e rilievi di sicurezza |

## Pezzi chiave
- Agenda: un blocco `section.agenda-item` per sessione in `index.html`, con titolo, durata, relatore e logo.
- Footer: link di download della guida "Prompting efficace" in `index.html`.
- Tab: barra `nav.tabs` con i pannelli `panel-agenda` e `panel-snake`; l'indirizzo con `#snake` apre il gioco.
- Snake: script in fondo a `index.html`, disegno su `canvas`; tastiera (frecce, WASD, spazio), swipe e tasti touch; il record resta nel `localStorage` del browser di chi gioca.

## Integrazioni
| Sistema | Tipo | Uso |
|---|---|---|
| Bucket S3 esterno | File statici via HTTPS | Loghi dei relatori e PDF della guida, referenziati da `index.html` |
| Google Fonts | Foglio di stile via HTTPS | Font Inter |
| cdnjs (Font Awesome 6.5) | Foglio di stile via HTTPS | Icone dell'agenda |
| GitHub Pages | Hosting statico, pubblicato da GitHub Actions | Pubblicazione del sito (solo `index.html`) |

<!-- question: chi gestisce il bucket S3 con loghi e PDF, e per quanto tempo resterà online? -->

## Architettura
Template `free`: nessun template del catalogo si applica. Architettura reale: un documento HTML
autosufficiente servito come file statico. Stili in un blocco `<style>` nella pagina; risorse
grafiche e PDF ospitati fuori dal repo. Un solo blocco `<script>` per i tab e il gioco, senza librerie.
Nessuna decisione architetturale registrata (non esistono ADR).

Pubblicazione: il workflow `.github/workflows/deploy-pages.yml` esegue `node --test` e, solo su
`main`, copia `index.html` in un artefatto e lo pubblica su GitHub Pages. Nelle impostazioni del repo
la sorgente di Pages deve essere "GitHub Actions".

<!-- question: la storia dei commit mostra un CNAME creato e poi rimosso: serve un dominio personalizzato? -->

## Aree delicate
Nessuna (`sensitive_paths` vuoto). L'unica attenzione: i link verso il bucket S3 esterno, che se
cambiano rompono loghi e download.

## Dove cercare ogni tipo di risposta
- «Perché manca un logo o il PDF non si scarica?» → gli URL delle risorse esterne in `index.html`.
- «Come cambio l'ordine o il testo delle sessioni?» → i blocchi `section.agenda-item` in `index.html`.

## Documentazione
Nessun documento oltre a questa mappa. Non c'è README.

## Glossario
- Agenda: l'elenco delle sessioni del workshop con durata e relatore.
- Snake: il gioco del serpente che mangia i punti e si allunga, nel secondo tab.

## Debito e problemi noti
Manca il README; le risorse dipendono da servizi esterni senza controllo di integrità. Dettaglio in
`docs/technical-debt.md`.

## Primi passi
- Aprire `index.html` nel browser: non serve nessun server.
- Test: `node --test` dalla radice del repo (Node 20 o successivo).
- Pubblicazione: il merge su `main` pubblica il sito; si può rilanciare a mano da *Actions → Deploy to GitHub Pages*.
