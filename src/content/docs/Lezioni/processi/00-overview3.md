---
title: 3 Overview
description: "Panoramica, mappa degli argomenti e obiettivi di apprendimento del Modulo 3 (Gestione dei Processi)."
---

### Obiettivi del Modulo 3

In questa unità esploriamo **come il Sistema Operativo trasforma i programmi in processi attivi, gestisce le interruzioni, coordina i thread, schedula la CPU e sincronizza l'accesso alle risorse condivise**:
* Distinguere programma statico e processo dinamico, la loro struttura in memoria (`3.1`) e il ciclo hardware/software delle interruzioni (`3.2`).
* Analizzare gli stati di un processo, le transizioni di stato e le strutture dati del kernel come il PCB e il cambio di contesto (`3.3`, `3.4`).
* Distinguere il concetto di thread da quello di processo e comprendere il multithreading (`3.5`).
* Valutare il ruolo dei tre livelli di scheduler e confrontare i principali algoritmi di schedulazione della CPU (`3.6`, `3.7`).
* Comprendere *Race Condition*, **Sezione Critica**, **Mutua Esclusione** e **Semafori di Dijkstra** (`3.8`), fino ad analizzare **Deadlock** (condizioni di Coffman) e **Cinque Filosofi a Cena** (`3.9`).

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **3.1** | Programma, Processo e Struttura in Memoria | Programma vs processo, relazione `1:N`, segmenti Testo/Dati/Heap/Stack, risorse |
| **3.2** | Polling, Interruzioni e Ciclo ISR/IRET | Polling vs interrupt, hardware/software (asincrone/sincrone, NMI, System Call), PC/PSW, Vettore, ISR, IRET |
| **3.3** | Stati e transizioni di stato | Ciclo di vita, modello a 5 stati (New, Ready, Running, Waiting, Terminated), stati Suspended |
| **3.4** | Strutture di gestione: PCB e Context Switch | Process Control Block, code di sistema (Ready/Waiting Queue), Context Switch e overhead |
| **3.5** | I Thread e il Multithreading | Processo vs Thread, memoria condivisa vs stack privato, User-level vs Kernel-level thread |
| **3.6** | Schedulazione dei processi | Scheduler a lungo/medio/breve termine, dispatcher, preemptive vs non-preemptive, metriche |
| **3.7** | Algoritmi di schedulazione della CPU | FCFS, SJF/SRTF, Priorità (starvation e aging), Round Robin, code multilivello, Gantt |
| **3.8** | Concorrenza, Sezione Critica e Semafori | Race Condition (Lost Update), Mutua Esclusione, Mutex, Semafori P/V, zero busy waiting |
| **3.9** | Deadlock, Coffman e Cinque Filosofi | 4 condizioni di Coffman, Cinque Filosofi a Cena, Cameriere/Asimmetrica/Atomica, Starvation vs Livelock |

:::tip[Esercitazioni Guidate del Modulo 3]
Metti alla prova diagrammi di Gantt (FCFS, SJF, Round Robin), semafori `P/V` e analisi del Deadlock nel sottomodulo [🧪 Esercitazioni Modulo 3](/tps_terza/lezioni/processi/lab/01-esercizi-processi/).
:::
