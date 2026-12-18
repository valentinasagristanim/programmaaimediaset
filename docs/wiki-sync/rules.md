# Regole di business di Programma AI Mediaset

Reviewed against `main` on 2026-12-18. Non-obvious rules of the application, with their
reason, where they are in the code and which ticket or decision they come from.

They are a hint, not the truth: **if a rule and the code disagree, the code wins** and the rule is
fixed.

## File

Do not read everything: search by keyword or open only the topic.

| File | Argomenti | Parole chiave |
|---|---|---|

Nessun file di regole per ora: il repo contiene solo una pagina informativa statica, senza logica
di business. Il primo comportamento con una regola da ricordare apre il suo `rules-<topic>.md`.

Every file ends with «Pending confirmation»: contradictions between code and documentation and open
doubts. It is the first thing worth looking at before touching that area.

## Come aggiungere o cambiare una regola

Under its topic, a bullet with this format. Full paths from the repo root: `mf.mjs rules-check`
checks that they exist and that the method is still in the file.

```markdown
- **BR-1 · <The rule in one sentence, in business language, readable by a non-technical demand manager.>**
  <what it applies to, exceptions>
  · Perché: <reason and who decided it: business, another team, development>
  · Dove: `<path/from/the/root>` — `<Class.Method>` (test: `<path>`)
  · Origine: <ticket>, PR, spec or postmortem (YYYY-MM-DD) | solo codice
  · Stato: vigente *(verificata)* | modificata il YYYY-MM-DD (prima: …)
```

A rule under «Pending confirmation» is shown to a business owner who answers OK or KO, so it also
carries, only while it is pending:

```markdown
  · Dubbio: <one yes/no question; OK means yes, KO means no>
  · Esempio: <one concrete case with made-up data: «an order of 1,200 euros waits for a manager»>
```

- **Every rule has an identifier `BR-n`**, unique in the repo and never reused: a removed rule keeps
  its number crossed out, a new one gets the next (`mf.mjs rules-ids` proposes them). Test cases and
  requirements cite the rule by that identifier.
- **The bold text is business language**: what happens, to whom and when. No class names, paths,
  methods or code: those go in «Where». `mf.mjs rules-check` rejects technical text there.
- **If a rule changes, do not delete it.** Rewrite it and leave in *Status* what it was before, the
  date and the ticket: «it used to be like this, why did it change?» is the most asked question.
- **Only what was hard to find** or was decided with business. What is seen reading the code in two
  minutes, no.
- **Do not invent.** A rule is current only if it was verified in the code or is fixed by a test;
  if it comes only from the code, its Source says «code only». What cannot be verified goes to
  «Pending confirmation», not to a rule.
- **No personal data**, identifiers of real cases, emails, URLs, secrets or configuration values that
  change per environment. Key names and status codes are fine.
- **A rule says something that can be true or false**, not a title: «Alerts on relevant changes»
  cannot be confirmed; «The editor is alerted when a result moves more than 2 points» can.
- When a doubt of «Pending confirmation» is closed, it moves to its topic as a rule: remove
  «Question» and «Example» and write the decision, who took it and the date in «Status».
