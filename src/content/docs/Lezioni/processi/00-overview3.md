---
title: 3 Overview
description: "Panoramica, mappa degli argomenti e obiettivi di apprendimento del Modulo 3 (Gestione dei Processi)."
---

### Obiettivi del Modulo 3

In questa unità esploriamo **come il Sistema Operativo trasforma i programmi in processi attivi, gestisce le interruzioni, coordina i thread e decide quale processo utilizza la CPU**:
* Distinguere programma statico e processo dinamico e comprendere il ciclo hardware/software delle interruzioni (`3.1`).
* Analizzare gli stati di un processo, le transizioni di stato e le strutture dati del kernel come il PCB e il cambio di contesto (`3.2`, `3.3`).
* Distinguere il concetto di thread da quello di processo e comprendere il multithreading (`3.4`).
* Valutare il ruolo dei tre livelli di scheduler e confrontare i principali algoritmi di schedulazione della CPU (`3.5`, `3.6`).
* Comprendere i rischi della concorrenza su risorse condivise (*Race Condition*, *Deadlock*), applicare la **Mutua Esclusione** tramite semafori e analizzare il problema classico dei **Cinque Filosofi a Cena** (`3.7`).

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **3.1** | Processi e Interruzioni | Programma vs processo, Testo/Dati/Heap/Stack, polling vs interrupt, Vettore, ISR, IRET |
| **3.2** | Stati e transizioni di stato | Ciclo di vita, modello a 5 stati (New, Ready, Running, Waiting, Terminated), stati Suspended |
| **3.3** | Strutture di gestione: PCB e Context Switch | Process Control Block, code di sistema (Ready/Waiting Queue), Context Switch e overhead |
| **3.4** | I Thread e il Multithreading | Processo vs Thread, memoria condivisa vs stack privato, User-level vs Kernel-level thread |
| **3.5** | Schedulazione dei processi | Scheduler a lungo/medio/breve termine, dispatcher, preemptive vs non-preemptive, metriche |
| **3.6** | Algoritmi di schedulazione della CPU | FCFS, SJF/SRTF, Priorità (starvation e aging), Round Robin, code multilivello, Gantt |
| **3.7** | Concorrenza, Mutua Esclusione e Cinque Filosofi | Race Condition, Sezione Critica, Mutex, Semafori P/V, Deadlock (Coffman), 5 Filosofi |

:::tip[Collegamento con il Laboratorio]
Le esercitazioni guidate su interruzioni e diagrammi di Gantt di scheduling sono raccolte nella sezione dedicata `🧪 Laboratorio & Esercizi`.
:::
