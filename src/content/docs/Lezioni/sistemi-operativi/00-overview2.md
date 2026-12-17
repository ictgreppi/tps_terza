---
title: 2 Overview
description: "Panoramica, mappa degli argomenti e obiettivi di apprendimento del Modulo 2 (Caratteristiche generali dei Sistemi Operativi)."
---

### Obiettivi del Modulo 2

In questa unità esploriamo **il ruolo, l'evoluzione storica, la struttura interna e le basi hardware su cui poggia un Sistema Operativo moderno**:
* Comprendere la doppia visione del Sistema Operativo (Macchina Virtuale e Gestore delle Risorse), il Bootstrap e la protezione hardware tra Modalità Utente e Riservata (`2.1`, `2.2`).
* Ripercorrere l'evoluzione dai sistemi Open Shop e Batch monoprogrammati alla multiprogrammazione, al Time Sharing e alle architetture SMP (`2.3` – `2.5`).
* Confrontare il Modello a Strati con l'architettura a Microkernel (`2.6`).
* Conoscere il Modello di Von Neumann, il ciclo Fetch-Decode-Execute e la gerarchia delle memorie (`2.7`, `2.8`).

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **2.1** | Aspetti introduttivi ai SO | Macchina Virtuale, Gestore Risorse, modello a buccia di cipolla, Bootstrap |
| **2.2** | Risorse hardware e software | Software applicativo/di sistema, System Call/API, Shell/GUI, User vs Kernel Mode |
| **2.3** | Primi Sistemi Operativi (Batch) | Open Shop, schede perforate, sistemi Batch, JCL, Monitor, collo di bottiglia I/O |
| **2.4** | Sistemi Multiprogrammati | Multiprogrammazione, registri limite, timer, interruzioni, DMA, SPOOLING |
| **2.5** | Time Sharing e Priorità | CPU-bound vs I/O-bound, priorità, time slice (Round Robin), architettura SMP |
| **2.6** | Funzioni e Struttura del SO | 4 macro-risorse, Modello a Strati (Layered), Microkernel, IPC |
| **2.7** | Architettura di Von Neumann | Programma memorizzato, CPU (ALU, CU, PC, IR, ACC), Bus, ciclo Fetch-Decode-Execute |
| **2.8** | Gerarchia delle Memorie | Piramide delle memorie, Cache, RAM vs ROM, Memorie di Massa (HDD vs SSD) |

:::tip[Esercitazioni Guidate del Modulo 2]
Metti in pratica multiprogrammazione, User/Kernel Mode, ciclo di Von Neumann e tempo medio di accesso in memoria nel sottomodulo [🧪 Esercitazioni Modulo 2](/tps_terza/lezioni/sistemi-operativi/lab/01-esercizi-so/).
:::
