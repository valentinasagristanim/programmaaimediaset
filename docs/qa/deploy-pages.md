# deploy-pages — report dei test

<!-- mf-qa: {"commit":"5d7d42c","dirty":true,"ok":true,"at":"2026-12-18T16:31:08.452Z"} -->

<!-- MediaFoundry test report. It lives in docs/qa/ and travels in the same PR as the code.
     The header and the regression table are written by `mf.mjs qa-start`: do not edit them by hand.
     Validate it with: mf.mjs qa-check . <KEY> -->

- **Risultato:** incompleto
- **Commit:** `5d7d42c`
- **Modifiche non committate:** sì (è stato testato ciò che c'era su disco)
- **Branch:** feat/deploy-pages
- **Ambiente:** local · linux · node v22.23.5
- **Ambiente dell'esecuzione manuale:** n/a
- **Versione rilasciata:** n/a
- **Permesso nell'ambiente:** n/a
- **Data:** 2026-12-18
- **Eseguito da:** Claude with MediaFoundry mf v1
- **Criteri presi da:** ticket deploy-pages (criteri proposti e approvati in chat)

## Criteri di accettazione
<!-- Result: pass · fail · no test · not tested. "pass" only if the valid case and the negative and
     edge cases the criterion defines were run in this session; each test, with its case. Type:
     automated · manual · manual in environment; combined with «+». -->

| Criterio | Test | Tipo | Risultato |
|---|---|---|---|
| CA-1: push su `main` o avvio manuale eseguono i test e non pubblicano se falliscono | `tests/deploy-workflow.test.mjs` › `CA-1: push to main and manual runs test before publishing` (valid) · `tests/deploy-workflow.test.mjs` › `CA-1 (edge): a manual run from another branch does not publish` (edge: avvio manuale da un branch diverso da main) | automatico | pass |
| CA-2: con i test verdi il sito va su GitHub Pages con le action ufficiali | `tests/deploy-workflow.test.mjs` › `CA-2: publishes with the official Pages actions` (valid: configurazione, passa) · pubblicazione reale su GitHub Pages (valid: esecuzione, non eseguibile qui) | automatico | non testato |
| CA-3: sulle PR verso `main` i test girano senza pubblicare | `tests/deploy-workflow.test.mjs` › `CA-3: pull requests run the tests without publishing` (negative: PR non pubblica) | automatico | pass |
| CA-4: permessi minimi, action fissate per commit, un deploy alla volta | `tests/deploy-workflow.test.mjs` › `CA-4: minimal permissions, pinned actions, one deploy at a time` (valid) | automatico | pass |
| CA-5: si pubblica solo il sito | `tests/deploy-workflow.test.mjs` › `CA-5: only the site files are published` (valid) | automatico | pass |

## Regressione
| Comando | Risultato | Dettaglio |
|---|---|---|
| `node --test` | passa | exit 0 · 0 s |
| `mf rules-check` | passa | exit 0 · 0 s |

## Mutazione
Nessuna eseguita.

## Difetti
<!-- DEF-n [defect | case error | business decision]: criterion, steps, expected, actual. "None" if there are none. -->
- Nessuno.

## Osservazioni sui casi
<!-- Only with imported QA cases: cases that cannot be tested as they are, duplicates or cases that
     contradict a current rule, with the text proposed to fix them at their source. -->
- Nessuna.

## Non testato
<!-- What could not be checked here and why. It is never taken as correct. -->
- Esecuzione reale del workflow su GitHub e pubblicazione su Pages (CA-1, CA-2): i test controllano il file del workflow, non un'esecuzione. Si verifica alla prima esecuzione sulla PR e dopo il merge su `main`.
- Blocco del deploy quando un test fallisce su GitHub (CA-1): garantito da `needs: build`, non provato con un'esecuzione reale.

## Dati di test rimasti
<!-- Only if tested in a deployed environment: what was created or changed there and whether it was
     cleaned up. "None" if nothing is left. -->
- Nessuno.

## Verifiche di una persona
<!-- What the agent cannot see or do (a mailbox, an external system): what to look at, who looked
     and what they saw. -->
- In Settings → Pages la sorgente deve essere "GitHub Actions": chi ha i permessi di amministrazione del repo lo controlla prima del merge.

## Test per la UAT
<!-- In business language, for whoever accepts: criterion, precondition (user or role and starting
     state), example data that is not real, action and expected result. -->
1. CA-3. Precondizione: una PR aperta verso `main`. Azione: aprire la scheda "Checks" della PR. Risultato atteso: il job "Test and package" è verde e il job "Deploy" risulta saltato.
2. CA-1, CA-2. Precondizione: la PR è approvata. Azione: fare il merge su `main` e aprire la scheda "Actions". Risultato atteso: "Deploy to GitHub Pages" termina in verde e il link dell'ambiente `github-pages` apre la pagina aggiornata.
3. CA-1 (rifiuto). Precondizione: un branch di lavoro diverso da `main`. Azione: avviare a mano il workflow da "Actions → Deploy to GitHub Pages → Run workflow" scegliendo quel branch. Risultato atteso: i test girano, il job "Deploy" viene saltato e il sito pubblicato non cambia.
4. CA-5. Precondizione: sito pubblicato. Azione: aprire l'indirizzo del sito seguito da `/AGENTS.md`. Risultato atteso: pagina non trovata (404).

## Accettazione (business o UAT)
<!-- Filled in by a person. The agent never changes it from "pending". -->
- **Stato:** in attesa
- **Chi e quando:** …
