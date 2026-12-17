---
title: 5 Overview
description: "Panoramica, mappa degli argomenti e obiettivi di apprendimento del Modulo 5 (Gestione dell'Input/Output)."
---

### Obiettivi del Modulo 5

In questa unità esploriamo **come il Sistema Operativo controlla e rende efficienti le periferiche di Input/Output, i dischi magnetici e i sistemi di archiviazione ridondanti RAID**:
* Classificare i dispositivi di I/O (a blocchi vs a caratteri) e comprendere il ruolo dei controllori e dei loro registri (`5.1`).
* Confrontare le tre architetture hardware di I/O (Polling, Interrupt, **DMA**) e gli strati software del sottosistema di I/O (*device driver*, *buffering*, *caching*, *spooling*) (`5.2`).
* Analizzare la geometria fisica dei dischi magnetici, i tempi di accesso e gli algoritmi di scheduling della testina (`5.3`).
* Confrontare i principali livelli **RAID** (0, 1, 5, 6, 10) in termini di prestazioni, capacità utile e tolleranza ai guasti (`5.4`).

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **5.1** | Dispositivi di I/O e Controllori | Dispositivi a blocchi vs caratteri, scala velocità, controller, registri, memory-mapped vs port-mapped I/O |
| **5.2** | Architettura di Input/Output | Polling vs Interrupt vs DMA, strati software I/O, device driver, buffering, caching, spooling |
| **5.3** | Dischi Magnetici e Scheduling | Piatti, tracce, cilindri, settori, seek/rotational/transfer time, FCFS, SSTF, SCAN, C-SCAN |
| **5.4** | I Dischi RAID | Ridondanza, striping, mirroring, parità distribuita, RAID 0, 1, 5, 6, 10 e fault tolerance |

:::tip[Esercitazioni Guidate del Modulo 5]
Allenati su DMA, scheduling della testina del disco (FCFS, SSTF, SCAN, C-SCAN) e dimensionamento RAID nel sottomodulo [🧪 Esercitazioni Modulo 5](/tps_terza/lezioni/io/lab/01-esercizi-io/).
:::
