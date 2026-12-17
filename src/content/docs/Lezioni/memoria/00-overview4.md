---
title: 4 Overview
description: "Panoramica, mappa degli argomenti e obiettivi di apprendimento del Modulo 4 (Gestione della Memoria)."
---

### Obiettivi del Modulo 4

In questa unità esploriamo **come il Sistema Operativo e la MMU gestiscono, proteggono e virtualizzano la memoria centrale (RAM) per far convivere decine di processi**:
* Distinguere spazio degli indirizzi logico e fisico e comprendere la protezione hardware tramite registri Base e Limite (`4.1`).
* Ripercorrere la catena di programmazione (compilatore, linker, loader) e confrontare rilocazione statica e dinamica (`4.2`).
* Analizzare le tecniche di allocazione contigua (partizioni fisse e variabili, frammentazione interna/esterna, *First/Best/Worst Fit*, compattazione) (`4.3`).
* Comprendere la **paginazione** (pagine, frame, Page Table, TLB), la **memoria virtuale** (*demand paging*, *page fault*, *thrashing*) e i principali algoritmi di rimpiazzamento delle pagine (`4.4` – `4.6`).

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **4.1** | Processi e Memoria | Indirizzi logici vs fisici, protezione hardware, registri Base e Limite, MMU |
| **4.2** | Rilocazione e Catena di Programmazione | Compilatore, assemblatore, linker, loader, address binding (compile/load/execution time) |
| **4.3** | Multiprogrammazione e Allocazione Contigua | Partizioni fisse/variabili, frammentazione interna/esterna, First/Best/Worst Fit, compattazione |
| **4.4** | La Paginazione | Pagine e frame, Page Table, traduzione indirizzo `(p, d)`, TLB, cenni a segmentazione |
| **4.5** | La Memoria Virtuale | Principio di località, demand paging, bit di presenza/modifica, gestione Page Fault, thrashing |
| **4.6** | Gestione e Rimpiazzamento Pagine | FIFO e Anomalia di Belady, Ottimo, LRU, Second Chance/Clock, Working Set |

:::tip[Esercitazioni Guidate del Modulo 4]
Esercitati su MMU Base/Limite, allocazione contigua, traduzione di indirizzi in paginazione e confronto FIFO vs LRU nel sottomodulo [🧪 Esercitazioni Modulo 4](/tps_terza/lezioni/memoria/lab/01-esercizi-memoria/).
:::
