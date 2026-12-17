---
title: "Esercitazioni Modulo 5 — Gestione dell'Input/Output"
description: "Esercizi guidati su carta con soluzioni a scomparsa su Polling/Interrupt/DMA, scheduling della testina del disco (FCFS, SSTF, SCAN, C-SCAN) e sistemi RAID."
---

### Introduzione

Questa scheda raccoglie **5 esercizi teorici guidati su carta** sul **Modulo 5** (`5.1`–`5.4`) su architetture di trasferimento I/O, calcolo degli spostamenti della testina del disco e dimensionamento di sistemi RAID.

---

### Esercizi Guidati

**1. Architetture I/O: Polling vs Interrupt vs DMA (`5.2`)**  
Un'applicazione deve leggere un blocco di `64 KiB` (`65.536 byte`) dal disco verso la RAM. Confronta quante volte viene coinvolta direttamente la CPU nel trasferimento dei singoli byte usando: **I/O a Interrupt** (1 interrupt ogni byte/parola trasferita) rispetto al **DMA (*Direct Memory Access*)**.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>• <strong>I/O a Interrupt (senza DMA):</strong> la CPU viene interrotta a ogni singolo byte (o word) pronto nel controller — nell'ordine di <strong>decine di migliaia di interrupt</strong> per un solo blocco da 64 KiB, con pesante overhead di salvataggio contesto.<br/>
  • <strong>DMA:</strong> la CPU programma il controller DMA una sola volta (indirizzo RAM, lunghezza 64 KiB, direzione) e torna a eseguire altri processi; il DMA trasferisce l'intero blocco direttamente in RAM e invia alla CPU <strong>un solo interrupt finale</strong> a trasferimento concluso!</p>
</details>
<br/>

**2. Disk Scheduling: FCFS vs SSTF (`5.3`)**  
La testina di un disco magnetico (cilindri numerati `0–199`) si trova al cilindro `50` e arrivano in coda le richieste: `82, 170, 43, 140, 24`. Calcola il percorso e lo spostamento totale della testina con **FCFS** e con **SSTF**.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>FCFS (50 → 82 → 170 → 43 → 140 → 24):</strong><br/>
  <code>|82−50| + |170−82| + |43−170| + |140−43| + |24−140|</code><br/>
  <code>= 32 + 88 + 127 + 97 + 116 = <strong>460 cilindri</strong></code>.<br/><br/>
  <strong>SSTF (sempre il cilindro più vicino: 50 → 43 → 24 → 82 → 140 → 170):</strong><br/>
  <code>|43−50| + |24−43| + |82−24| + |140−82| + |170−140|</code><br/>
  <code>= 7 + 19 + 58 + 58 + 30 = <strong>172 cilindri</strong></code> (meno della metà di FCFS!).</p>
</details>
<br/>

**3. Disk Scheduling: SCAN (Ascensore) e C-SCAN (`5.3`)**  
Sullo stesso disco dell'esercizio 2 (cilindri `0–199`, testina al cilindro `50` in movimento **crescente verso `199`**, coda `82, 170, 43, 140, 24`), calcola lo spostamento totale con **SCAN** (arrivando fino all'estremo `199` prima di invertire) e con **C-SCAN** (ritorno rapido `199 → 0` conteggiato nel movimento testina).
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>SCAN (50 → 82 → 140 → 170 → 199 → 43 → 24):</strong><br/>
  <code>(199 − 50) + (199 − 24) = 149 + 175 = <strong>324 cilindri</strong></code>.<br/>
  <em>Verifica passo-passo:</em> <code>32 + 58 + 30 + 29 + 156 + 19 = 324</code>.<br/><br/>
  <strong>C-SCAN (50 → 82 → 140 → 170 → 199 → 0 → 24 → 43):</strong><br/>
  <code>(199 − 50) + (199 − 0) + (43 − 0) = 149 + 199 + 43 = <strong>391 cilindri</strong></code>.<br/>
  <em>Nota didattica:</em> C-SCAN percorre più cilindri di SCAN ma garantisce tempi di attesa più uniformi, evitando che i cilindri centrali siano favoriti due volte a ogni giro.</p>
</details>
<br/>

**4. Capacità Utile e Tolleranza ai Guasti RAID (`5.4`)**  
Un server monta **6 dischi da `4 TB`** ciascuno. Calcola la capacità utile complessiva e il numero massimo di dischi guasti tollerati in **RAID 0**, **RAID 5**, **RAID 6** e **RAID 10**.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>• <strong>RAID 0:</strong> <code>6 × 4 = <strong>24 TB</strong></code> utili · Tollera <strong>0 dischi</strong> (un guasto distrugge tutti i dati).<br/>
  • <strong>RAID 5:</strong> <code>(6 − 1) × 4 = <strong>20 TB</strong></code> utili · Tollera <strong>1 disco qualsiasi</strong> (parità distribuita).<br/>
  • <strong>RAID 6:</strong> <code>(6 − 2) × 4 = <strong>16 TB</strong></code> utili · Tollera <strong>2 dischi qualsiasi</strong> (doppia parità).<br/>
  • <strong>RAID 10:</strong> <code>(6 / 2) × 4 = <strong>12 TB</strong></code> utili · Tollera <strong>1 disco per ciascuna delle 3 coppie mirror</strong> (fino a 3 dischi se in coppie distinte, ma 2 dischi della stessa coppia causano perdita dati).</p>
</details>
<br/>

**5. Progetto di Archiviazione Aziendale (`5.4`)**  
Una scuola dispone di **4 dischi da `8 TB`** e deve realizzare un archivio con almeno **`20 TB` di spazio utile** che **non perda dati** se si rompe 1 disco all'improvviso. Quali livelli RAID tra `0`, `1/10`, `5` e `6` soddisfano entrambi i requisiti? Giustifica la scelta con i calcoli.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>• <strong>RAID 0:</strong> <code>32 TB</code> utili, ma tollera <code>0</code> guasti → <strong>scartato</strong>.<br/>
  • <strong>RAID 10:</strong> tollera 1 guasto (anche 2 in coppie diverse), ma offre solo <code>(4 / 2) × 8 = 16 TB &lt; 20 TB</code> → <strong>scartato</strong>.<br/>
  • <strong>RAID 6:</strong> tollera 2 guasti, ma offre solo <code>(4 − 2) × 8 = 16 TB &lt; 20 TB</code> → <strong>scartato</strong>.<br/>
  • <strong>RAID 5:</strong> offre <code>(4 − 1) × 8 = <strong>24 TB</strong> ≥ 20 TB</code> e tollera <strong>1 disco guasto qualsiasi</strong> → <strong>unica scelta corretta!</strong></p>
</details>
<br/>
