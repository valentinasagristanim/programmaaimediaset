# Debito tecnico e sicurezza — Programma AI Mediaset

Audited against `main` at commit `625d44a` on 2026-12-18 by Claude with MediaFoundry setup.

<!-- Written by setup (mf-setup, step «Audit») and kept by the team. Validate it with:
     node <mf skill>/scripts/mf.mjs audit-check .
     The audit only reports: it never changes code or dependencies, and a critical finding does not
     stop setup. Every finding has an identifier TD-n (never reused), a category, a severity, where
     it is and a recommendation. Secrets: the path and the key name, NEVER the value.
     Categories: security · third-party · code · functional · tests · infrastructure · documentation
     Severities: critical · high · medium · low       Status: open · accepted · fixed
     Everything in the project language (project.yml → language), headings and field names included. -->

## Riepilogo

| Categoria | Critica | Alta | Media | Bassa |
|---|---|---|---|---|
| Sicurezza | 0 | 0 | 0 | 1 |
| Terze parti | 0 | 0 | 0 | 0 |
| Codice | 0 | 0 | 0 | 0 |
| Funzionale | 0 | 0 | 0 | 0 |
| Test | 0 | 0 | 0 | 0 |
| Infrastruttura | 0 | 0 | 2 | 0 |
| Documentazione | 0 | 0 | 0 | 1 |

Nessun rilievo critico o alto: è una pagina statica senza dati né logica di business. Per prima cosa
conviene una pipeline che esegua i test e pubblichi la pagina (TD-1), poi portare nel repo o sotto
controllo del team le risorse oggi ospitate su un bucket esterno (TD-2).

## Rilievi

- **TD-1 · Nel repo non c'è una pipeline CI che esegua i test e pubblichi la pagina.**
  · Categoria: infrastruttura
  · Gravità: media
  · Dove: repository (manca `.github/workflows/`)
  · Raccomandazione: aggiungere un workflow GitHub Actions che esegua `node --test` a ogni PR e pubblichi la pagina dopo il merge su `main` (fatto il 2026-12-18 con `.github/workflows/deploy-pages.yml`, task deploy-pages)
  · Stato: risolto

- **TD-2 · Loghi e guida PDF sono ospitati su un bucket S3 esterno al repo, senza un responsabile documentato.**
  · Categoria: infrastruttura
  · Gravità: media
  · Dove: `index.html` (attributi `src` dei loghi e `href` del link di download)
  · Raccomandazione: versionare le immagini nel repo (o in un bucket di proprietà del team con responsabile e scadenza noti) e verificare che il bucket non permetta scritture pubbliche
  · Stato: aperto

- **TD-3 · Il foglio di stile di Font Awesome è caricato da CDN senza controllo di integrità (SRI).**
  · Categoria: sicurezza
  · Gravità: bassa
  · Dove: `index.html` (tag `link` di Font Awesome 6.5.0, riga 10)
  · Raccomandazione: aggiungere l'attributo `integrity` con l'hash pubblicato da cdnjs, oppure servire il file dal repo
  · Stato: aperto

- **TD-4 · Manca un README che spieghi cos'è il sito, come provarlo e come si pubblica.**
  · Categoria: documentazione
  · Gravità: bassa
  · Dove: repository
  · Raccomandazione: aggiungere un README breve con scopo, apertura locale, test e pubblicazione
  · Stato: aperto

## Controlli eseguiti
- `mf.mjs audit-scan` (MediaFoundry v1), 2026-12-18: segreti versionati (nessuno), runtime fuori supporto (nessuno), Dockerfile e file di lock (non presenti), CI e README (assenti → TD-1, TD-4). Il rilievo «nessun test» non è riportato perché il setup aggiunge `tests/smoke.test.mjs`.
- Revisione manuale di `index.html` contro `security/general.md`: nessun segreto, nessun input dell'utente, nessun JavaScript; risorse esterne tutte in HTTPS (verificato anche dallo smoke test); dipendenze esterne senza SRI → TD-3; risorse fuori dal repo → TD-2.

## Controlli non eseguiti
- Audit delle dipendenze: non applicabile, il repo non ha manifest né pacchetti.
- Verifica dei permessi del bucket S3: nessun accesso all'account AWS da questa sessione.
- Revisione funzionale contro le regole: non ci sono regole di business.
