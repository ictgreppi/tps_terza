---
title: "Esercitazioni Modulo 2 — Sistemi Operativi e Hardware"
description: "Esercizi guidati su carta con soluzioni a scomparsa su multiprogrammazione, User/Kernel Mode, ciclo di Von Neumann, Hit Rate della Cache e architetture di SO."
---

### Introduzione

Questa scheda raccoglie **5 esercizi guidati su carta** sul **Modulo 2** (`2.1`–`2.8`): dai vantaggi quantitativi della multiprogrammazione fino al tracciamento del ciclo di Von Neumann e al tempo medio di accesso in memoria. Prova a svolgerli prima di aprire **"Mostra la soluzione"**.

---

### Esercizi Guidati

**1. Monoprogrammazione vs Multiprogrammazione (`2.3`, `2.4`)**  
Due programmi P<sub>1</sub> e P<sub>2</sub> eseguono ciascuno la stessa sequenza: `2 ms` di CPU, `4 ms` di I/O e `2 ms` di CPU. Confronta il tempo totale di completamento e la percentuale di utilizzo della CPU tra **monoprogrammazione** e **multiprogrammazione ideale**.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>Monoprogrammazione (esecuzione sequenziale):</strong><br/>
  • P<sub>1</sub> impiega <code>2 + 4 + 2 = 8 ms</code>; solo dopo parte P<sub>2</sub> per altri <code>8 ms</code>.<br/>
  • Tempo totale = <strong><code>16 ms</code></strong>; CPU attiva per <code>4 + 4 = 8 ms</code> → utilizzo CPU = <code>8 / 16 = <strong>50%</strong></code>.<br/><br/>
  <strong>Multiprogrammazione ideale (sovrapposizione CPU/I/O):</strong><br/>
  • <code>[0–2]</code> CPU su P<sub>1</sub> → <code>[2–6]</code> P<sub>1</sub> fa I/O mentre la CPU avvia P<sub>2</sub> <code>[2–4]</code>, poi P<sub>2</sub> fa I/O <code>[4–8]</code>.<br/>
  • A <code>t = 6</code> termina l'I/O di P<sub>1</sub>, che fa gli ultimi <code>2 ms</code> di CPU <code>[6–8]</code> e termina.<br/>
  • A <code>t = 8</code> termina l'I/O di P<sub>2</sub>, che fa gli ultimi <code>2 ms</code> di CPU <code>[8–10]</code> e termina.<br/>
  • Tempo totale = <strong><code>10 ms</code></strong>; CPU attiva per <code>8 ms</code> su <code>10 ms</code> → utilizzo CPU = <strong><code>80%</code></strong>.</p>
</details>
<br/>

**2. Modalità Utente (*User Mode*) vs Modalità Riservata (*Kernel Mode*) (`2.2`)**  
Per ciascuna delle 5 operazioni seguenti indica se può essere eseguita direttamente in **User Mode** oppure richiede il passaggio in **Kernel Mode** (tramite *System Call*):  
a) Sommare due variabili intere nella propria RAM privata.  
b) Leggere direttamente un settore fisico del disco SSD.  
c) Modificare il valore dei registri hardware Base e Limite.  
d) Chiedere al Sistema Operativo di aprire un file sul disco.  
e) Disabilitare le interruzioni hardware della CPU.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>• <strong>a) User Mode:</strong> calcolo ordinario su dati privati del processo.<br/>
  • <strong>b) Kernel Mode:</strong> accesso diretto all'hardware vietato alle applicazioni.<br/>
  • <strong>c) Kernel Mode:</strong> istruzione privilegiata (se concessa a un utente violerebbe la protezione della RAM).<br/>
  • <strong>d) User Mode → System Call → Kernel Mode:</strong> il programma invoca la System Call in User Mode, ma l'accesso reale al disco viene svolto dal Kernel.<br/>
  • <strong>e) Kernel Mode:</strong> disabilitare gli interrupt è un'istruzione privilegiata riservata al SO.</p>
</details>
<br/>

**3. Tracciamento del Ciclo di Von Neumann (`2.7`)**  
In una CPU con accumulatore (`ACC`), il programma parte dall'indirizzo `100` con le seguenti istruzioni (ogni istruzione occupa 1 cella):  
* Indirizzo `100`: `LOAD 200` (carica in `ACC` il valore della cella `200`)  
* Indirizzo `101`: `ADD 201` (somma ad `ACC` il valore della cella `201`)  
* Indirizzo `102`: `STORE 202` (salva `ACC` nella cella `202`)  

Sapendo che `RAM[200] = 14` e `RAM[201] = 27`, indica lo stato di `PC`, `IR`, `ACC` e `RAM[202]` al termine di ciascuno dei tre cicli *Fetch-Decode-Execute*.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>• <strong>Fine Ciclo 1:</strong> <code>IR = LOAD 200</code>, <code>PC = 101</code>, <code>ACC = 14</code>, <code>RAM[202]</code> invariata.<br/>
  • <strong>Fine Ciclo 2:</strong> <code>IR = ADD 201</code>, <code>PC = 102</code>, <code>ACC = 14 + 27 = <strong>41</strong></code>, <code>RAM[202]</code> invariata.<br/>
  • <strong>Fine Ciclo 3:</strong> <code>IR = STORE 202</code>, <code>PC = 103</code>, <code>ACC = 41</code>, <code>RAM[202] = <strong>41</strong></code>.</p>
</details>
<br/>

**4. Gerarchia delle Memorie e Tempo Medio di Accesso (`2.8`)**  
Un sistema ha una **Cache** con tempo di accesso di `2 ns` e una **RAM** con tempo di accesso di `60 ns`. Se il **Cache Hit Rate** è del `90%` (nel 90% dei casi il dato è già in Cache; nel 10% dei casi di *miss* occorre leggere dalla RAM), calcola il **tempo medio di accesso** (trascurando il tempo di lookup parallelo).
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>Applichiamo la media pesata:<br/>
  <code>T_medio = (0,90 × 2 ns) + (0,10 × 60 ns) = 1,8 ns + 6,0 ns = <strong>7,8 ns</strong></code>.<br/>
  Nonostante la RAM impieghi `60 ns`, grazie alla Cache il sistema si comporta quasi 8 volte più velocemente!</p>
</details>
<br/>

**5. Diagnosi Architetturale: Modello a Strati vs Microkernel (`2.6`)**  
Un bug nel driver della scheda audio provoca un errore grave di accesso in memoria. Spiega cosa accade all'intero Sistema Operativo nel caso di un **kernel monolitico / a strati** rispetto a un'architettura a **Microkernel**.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>• Nel <strong>kernel monolitico / a strati</strong> il driver gira in <em>Kernel Mode</em> con privilegi totali: un suo errore critico può corrompere la memoria del nucleo e bloccare l'intero sistema (es. schermata blu / <em>Kernel Panic</em>).<br/>
  • Nel <strong>Microkernel</strong> il driver audio è un servizio isolato che gira in <em>User Mode</em>: il crash colpisce solo quel singolo servizio, che il SO può riavviare senza spegnere il computer (a costo di un leggero overhead nelle comunicazioni IPC).</p>
</details>
<br/>
