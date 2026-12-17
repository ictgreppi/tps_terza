# Linee Guida di Progetto — `tps_terza` (TPSIT Classe 3ª)

Questo repository ospita la dispensa didattica ufficiale di **TPSIT — Classe Terza** (studenti 16–17 anni, IISS Alessandro Greppi, a cura del Prof. Privitera), costruita con **Astro 7 + Starlight 0.43** e pubblicata su GitHub Pages (`https://ictgreppi.github.io/tps_terza`).

---

## 1. Profilo Didattico e Struttura del Corso

* **Taglio didattico:** Dispensa **prettamente teorica d'aula** progettata per la proiezione alla **LIM** e lo studio autonomo (senza laboratorio PC obbligatorio in aula).
* **Ritmo per lezione (1 ora d'aula):** Ogni lezione è calibrata per **1 ora di lezione** alla LIM, con lunghezza target di **`950 – 1.400` parole**.
  * **NON accorpare** le lezioni esistenti da 1 ora.
  * **MANTENERE** intatte le lezioni `2.7` (*Architettura di Von Neumann*) e `2.8` (*Gerarchia delle Memorie*).
* **Educazione Civica:** In classe 3ª TPSIT **non** si tratta Educazione Civica; non creare sezioni o voci sidebar dedicate.
* **Esercitazioni guidate nei sottomoduli `lab/` per modulo:**
  * Non esiste una sezione generica globale `Laboratorio & Esercizi`.
  * Ogni modulo contiene il proprio sottomodulo `Lezioni/<modulo>/lab/` con esercizi teorici guidati su carta e soluzioni a scomparsa `<details>`:
    1. `Lezioni/codifica/lab/01-esercizi-codifica.md` (Modulo 1: `1.1`–`1.12`)
    2. `Lezioni/sistemi-operativi/lab/01-esercizi-so.md` (Modulo 2: `2.1`–`2.8`)
    3. `Lezioni/processi/lab/01-esercizi-processi.md` (Modulo 3: `3.1`–`3.9`)
    4. `Lezioni/memoria/lab/01-esercizi-memoria.md` (Modulo 4: `4.1`–`4.6`)
    5. `Lezioni/io/lab/01-esercizi-io.md` (Modulo 5: `5.1`–`5.4`)
  * Ogni `00-overview<N>.md` e le lezioni chiave contengono un box `:::tip` con link diretto al sottomodulo `/tps_terza/lezioni/<modulo>/lab/.../`.

---

## 2. Standard Editoriale (`didattica-starlight`)

* **Numerazione obbligatoria:** Ogni lezione del modulo `N` usa il prefisso `N.K` nel `title` YAML (es. `"3.8 Concorrenza, Race Condition, Sezione Critica e Semafori"`). Gli Overview usano `N Overview`, i Ripassi `"N Ripasso Generale (Moduli N.1 - N.K)"`.
* **Sezioni obbligatorie in ogni lezione teorica (nell'ordine esatto):**
  1. `### Introduzione`
  2. `### Sviluppo dell'Argomento` (con sottoparagrafi numerati `#### 1. ...` visibili nell'indice analitico)
  3. Almeno un box `:::tip[Idea chiave]` e un `:::caution[Errore tipico in verifica]`
  4. `### Mettiti alla prova (Domande Flash)` — 3 domande con soluzione in `<details>`
  5. `### Sintesi`
  6. `### Glossario`
* **Ripassi Generali:** 25–35 domande aperte con risposte a scomparsa `<details>`.
* **Badge di revisione e Changelog (`src/data/changelog.json`):** a ogni modifica significativa ai contenuti didattici (nuove lezioni, esercitazioni, simulatori o correzioni rilevanti), aggiungere una nuova voce **in cima** a `src/data/changelog.json` (`date` in formato `YYYY-MM-DD`, `version`, `changes` in italiano chiaro per gli studenti); il componente `src/components/RevisionBadge.astro` nella Home Page si aggiorna automaticamente dalla prima voce.

---

## 3. Regole Tecniche, Grafica Matrix e Verifica

* **Tema grafico "Matrix Terminale Curato":**
  * Dark mode default (`#060b08` + accenti `#00e676`), Light mode Salva-LIM (`#f6faf7` + accenti `#0a6c3c`), font **Atkinson Hyperlegible** + **JetBrains Mono**.
  * **Larghezza testo al `100%`:** non applicare `max-width: 78ch` o limiti simili a paragrafi, elenchi, titoli o box.
  * **Indice analitico a scomparsa:** `tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 4 }` aperto dal pulsante `📑 Indice` in `MenuToggle.astro` (con guardia `window.__tpsLimToolbarInit` per il doppio montaggio di `ThemeSelect` e persistenza `localStorage` di `Schermo Intero` e `Zoom`).
  * **Header pulito:** nessuna barra orizzontale di avanzamento/LED nell'header (l'avanzamento lettura + Torna su è gestito dal dock flottante in `src/components/PageFooter.astro`).
* **Starlight `v0.43` e Sidebar:**
  * Le pagine principali di ogni modulo sono elencate con `{ slug: 'lezioni/...' }`; il sottomodulo `lab/` usa la sintassi compatibile `v0.39+`: `{ label: '🧪 Esercitazioni Modulo N', collapsed: false, items: [{ autogenerate: { directory: 'Lezioni/<modulo>/lab' } }] }`.
  * Mantenere `markdown: { gfm: true }` in `astro.config.mjs`.
* **Componenti Astro (SVG & Lavagne LIM):**
  * Usare sempre la classe Starlight **`not-content`** sul contenitore radice (`diagramma-box not-content` / `widget-lim not-content no-print`) e le variabili `--diag-*` per compatibilità dark/light.
  * Nessun pulsante di stampa inline nei file `.md`/`.mdx` (centralizzato in `PageFooter.astro`).
  * Nessun delimitatore LaTeX `$...$`; usare backtick, Unicode (`²`, `×`, `−`, `→`) o `<sup>`/`<sub>`.
  * Codifica sempre UTF-8 (evitare PowerShell `Get-Content` senza `-Encoding UTF8`).
* **Verifica obbligatoria prima di concludere qualsiasi modifica:**
  ```powershell
  $env:ASTRO_TELEMETRY_DISABLED="1"; npm run build
  ```
  Verificare 0 errori di build, 0 warning MDX/YAML, 0 tabelle GFM non parsate (`| :--- |`) e 0 link interni rotti in `dist/`.
