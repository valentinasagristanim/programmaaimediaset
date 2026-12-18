# Programma AI Mediaset

<!-- Kept by the team. Short (under ~100 lines): only working rules. Knowledge of the system goes in
     docs/wiki-sync/. CLAUDE.md must contain only the line: @AGENTS.md -->

## Prima di qualsiasi attività
- Leggi `docs/wiki-sync/map.md`: cos'è il sito, dove si trova ogni cosa e le aree delicate.
- Prima di cambiare un comportamento, cerca l'area in `docs/wiki-sync/rules.md` e leggi il suo argomento.

## Come lavoriamo qui
- Attività di sviluppo: flusso MediaFoundry → `mf: <ticket>`.
- Quello che va concordato prima con il business: `mf: prepara il requisito di …` (`docs/requirements/`)
  e, se ci sono schermate, `mf: mockup di …` (`docs/mockups/`).
- Prima del merge: il report di test (`docs/qa/<KEY>.md`) va nella stessa PR.
- Verifica, percorsi sensibili, autonomia e lingua dei contenuti: `.media-foundry/project.yml`.
- Se una modifica cambia un comportamento di business, aggiorna la sua regola (BR-n) in `docs/wiki-sync/`
  nella stessa PR: una regola che cambia non si cancella, si riscrive lasciando com'era prima e il ticket.
- Debito tecnico e rilievi di sicurezza noti: `docs/technical-debt.md`.

## Regole del team
<!-- One line per rule. Example: "Public endpoints always versioned (/v1/...)". -->

## Minimi aziendali
- Risposte in italiano; codice, identificatori e commit in inglese (Conventional Commits).
- Mai segreti nel codice, nella configurazione versionata o nei log.
- Mai push diretti su `main` o `dev`; tutto entra tramite PR revisionata.
