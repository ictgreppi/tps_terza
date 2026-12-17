---
title: "Esercitazioni Modulo 3 — Gestione dei Processi"
description: "Esercizi guidati su carta con soluzioni a scomparsa su diagrammi di Gantt (FCFS, SJF, SRTF, Round Robin), stati di processo, Race Condition, semafori P/V e Cinque Filosofi."
---

### Introduzione

Questa scheda raccoglie **6 esercizi svolti su carta** sul **Modulo 3** (`3.1`–`3.9`), calibrati sulle tipologie più frequenti in verifica scritta: diagrammi di Gantt, tempi di attesa e completamento, transizioni di stato, sincronizzazione con semafori e analisi del Deadlock.

---

### Esercizi Guidati

**1. Scheduling CPU: FCFS vs SJF non-preemptive (`3.6`, `3.7`)**  
Tre processi arrivano tutti all'istante `t = 0` nell'ordine `P1` (burst `9 ms`), `P2` (burst `3 ms`), `P3` (burst `6 ms`). Costruisci il diagramma di Gantt e calcola il **Waiting Time medio** con **FCFS** e con **SJF non-preemptive**.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>FCFS (P1 → P2 → P3):</strong><br/>
  • Gantt: <code>P1 [0–9]</code> | <code>P2 [9–12]</code> | <code>P3 [12–18]</code>.<br/>
  • Waiting Time: <code>P1 = 0</code>, <code>P2 = 9</code>, <code>P3 = 12</code> → media = <code>(0 + 9 + 12) / 3 = <strong>7 ms</strong></code>.<br/><br/>
  <strong>SJF non-preemptive (P2 → P3 → P1):</strong><br/>
  • Gantt: <code>P2 [0–3]</code> | <code>P3 [3–9]</code> | <code>P1 [9–18]</code>.<br/>
  • Waiting Time: <code>P2 = 0</code>, <code>P3 = 3</code>, <code>P1 = 9</code> → media = <code>(0 + 3 + 9) / 3 = <strong>4 ms</strong></code> (quasi dimezzata!).</p>
</details>
<br/>

**2. Scheduling Round Robin (`q = 4 ms`) (`3.7`)**  
Con gli stessi tre processi dell'esercizio precedente (`P1 = 9 ms`, `P2 = 3 ms`, `P3 = 6 ms`, tutti arrivati a `t = 0`), traccia il diagramma di Gantt con **Round Robin (`q = 4 ms`)** e calcola **Turnaround Time medio** e **Waiting Time medio**.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>• Gantt RR (<code>q = 4</code>): <code>P1 [0–4]</code> (resta 5) → <code>P2 [4–7]</code> (<strong>fine 7</strong>) → <code>P3 [7–11]</code> (resta 2) → <code>P1 [11–15]</code> (resta 1) → <code>P3 [15–17]</code> (<strong>fine 17</strong>) → <code>P1 [17–18]</code> (<strong>fine 18</strong>).<br/>
  • <strong>Turnaround Time (Fine − Arrivo):</strong> <code>P1 = 18</code>, <code>P2 = 7</code>, <code>P3 = 17</code> → TT medio = <code>(18 + 7 + 17) / 3 = <strong>14 ms</strong></code>.<br/>
  • <strong>Waiting Time (TT − Burst):</strong> <code>P1 = 18 − 9 = 9</code>, <code>P2 = 7 − 3 = 4</code>, <code>P3 = 17 − 6 = 11</code> → WT medio = <code>(9 + 4 + 11) / 3 = <strong>8 ms</strong></code>.</p>
</details>
<br/>

**3. SJF non-preemptive vs SRTF (preemptive) con Arrivi Sfalsati (`3.7`)**  
Considera quattro processi con tempi di arrivo diversi:  
`P1` (arrivo `0`, burst `7`), `P2` (arrivo `2`, burst `4`), `P3` (arrivo `4`, burst `1`), `P4` (arrivo `5`, burst `4`).  
Calcola il **Waiting Time medio** con **SJF non-preemptive** e con **SRTF (preemptive)**.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>SJF non-preemptive:</strong><br/>
  • A <code>t = 0</code> c'è solo P1 → <code>P1 [0–7]</code>. A <code>t = 7</code> sono pronti P2 (4), P3 (1), P4 (4) → parte P3 <code>[7–8]</code>, poi P2 <code>[8–12]</code>, infine P4 <code>[12–16]</code>.<br/>
  • WT (Inizio − Arrivo): <code>P1 = 0</code>, <code>P2 = 8 − 2 = 6</code>, <code>P3 = 7 − 4 = 3</code>, <code>P4 = 12 − 5 = 7</code> → WT medio = <code>(0 + 6 + 3 + 7) / 4 = <strong>4 ms</strong></code>.<br/><br/>
  <strong>SRTF (preemptive):</strong><br/>
  • <code>[0–2]</code> P1 (resta 5); a <code>t = 2</code> arriva P2 (4 &lt; 5) → prelazione: <code>[2–4]</code> P2 (resta 2).<br/>
  • A <code>t = 4</code> arriva P3 (1 &lt; 2) → prelazione: <code>[4–5]</code> P3 (<strong>fine 5</strong>).<br/>
  • A <code>t = 5</code> pronti P1 (5), P2 (2), P4 (4) → riprende P2 <code>[5–7]</code> (<strong>fine 7</strong>), poi P4 <code>[7–11]</code> (<strong>fine 11</strong>), infine P1 <code>[11–16]</code> (<strong>fine 16</strong>).<br/>
  • TT (Fine − Arrivo): <code>P1 = 16</code>, <code>P2 = 5</code>, <code>P3 = 1</code>, <code>P4 = 6</code>.<br/>
  • WT (TT − Burst): <code>P1 = 9</code>, <code>P2 = 1</code>, <code>P3 = 0</code>, <code>P4 = 2</code> → WT medio = <code>(9 + 1 + 0 + 2) / 4 = <strong>3 ms</strong></code>.</p>
</details>
<br/>

**4. Ciclo di Vita a 5 Stati e PCB (`3.3`, `3.4`)**  
Traccia la sequenza esatta degli stati attraversati da un processo P durante questi eventi:  
1) Utente avvia il programma e lo scheduler lo ammette in RAM.  
2) Lo scheduler a breve termine gli assegna la CPU.  
3) Scade il *time slice* del timer.  
4) Riceve di nuovo la CPU e invoca una System Call di lettura da SSD.  
5) Il controller SSD invia l'interrupt di completamento lettura.  
6) Riprende la CPU ed esegue l'ultima istruzione.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><code>New</code> → (1) <code>Ready</code> → (2) <code>Running</code> → (3) <code>Ready</code> → (4a) <code>Running</code> → (4b) <code>Waiting</code> → (5) <strong><code>Ready</code></strong> (mai direttamente <code>Running</code>!) → (6a) <code>Running</code> → (6b) <code>Terminated</code>.<br/>
  A ogni uscita da <code>Running</code> il Kernel salva PC, PSW e registri CPU nel <strong>PCB</strong> di P.</p>
</details>
<br/>

**5. Race Condition e Protezione con Semaforo Binario (`3.8`)**  
Due thread T<sub>1</sub> e T<sub>2</sub> devono entrambi eseguire `totale = totale + 10` su una variabile condivisa inizializzata a `totale = 50`.  
a) Mostra una sequenza di istruzioni `LOAD / ADD / STORE` intercalate da un Context Switch che produce il risultato errato `60` invece di `70`.  
b) Riscrivi il frammento protetto con un semaforo binario `S = 1`.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>a) Intercalazione con Lost Update:</strong><br/>
  1) T<sub>1</sub>: <code>LOAD totale</code> (legge 50) → <code>ADD 10</code> (calcola 60) → <em>Context Switch!</em><br/>
  2) T<sub>2</sub>: <code>LOAD totale</code> (legge ancora 50) → <code>ADD 10</code> (calcola 60) → <code>STORE 60</code>.<br/>
  3) T<sub>1</sub> riprende: <code>STORE 60</code> → <code>totale</code> vale <strong>60</strong> invece di <strong>70</strong>!<br/><br/>
  <strong>b) Protezione con semaforo binario <code>S = 1</code>:</strong><br/>
  <code>P(S); totale = totale + 10; V(S);</code><br/>
  Se T<sub>1</sub> entra per primo (<code>S</code> scende a <code>0</code>), T<sub>2</sub> chiamando <code>P(S)</code> si sospende in stato <code>Waiting</code> finché T<sub>1</sub> non conclude e chiama <code>V(S)</code>. Così T<sub>2</sub> leggerà <code>60</code> e scriverà correttamente <strong><code>70</code></strong>.</p>
</details>
<br/>

**6. Analisi di Coffman e Soluzione Asimmetrica nei Cinque Filosofi (`3.9`)**  
Supponi che tutti e 5 i filosofi `F0`–`F4` chiedano le forchette nello stesso istante.  
a) Verifica che nel protocollo ingenuo (tutti prima sinistra, poi destra) valgono tutte e 4 le condizioni di Coffman.  
b) Mostra cosa accade se `F4` usa la **soluzione asimmetrica** (chiede prima `B0` e poi `B4`): quale filosofo mangia per primo e quale condizione di Coffman viene spezzata?
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>a) Protocollo ingenuo:</strong> 1) <em>Mutua Esclusione</em> (ogni forchetta è usata da un solo filosofo); 2) <em>Possesso e Attesa</em> (ognuno tiene <code>B[i]</code> e aspetta <code>B[(i+1)%5]</code>); 3) <em>Non-Prelazione</em> (nessuno strappa forchette); 4) <em>Attesa Circolare</em> (<code>F0→F1→F2→F3→F4→F0</code>) → <strong>Deadlock</strong>.<br/><br/>
  <strong>b) Soluzione asimmetrica:</strong> <code>F0</code> prende <code>B0</code>, <code>F1</code> prende <code>B1</code>, <code>F2</code> prende <code>B2</code>, <code>F3</code> prende <code>B3</code>. Quando <code>F4</code> chiede per prima <code>B0</code>, trova <code>B0</code> occupata da <code>F0</code> e si blocca <em>senza</em> prendere <code>B4</code>. La forchetta <code>B4</code> resta libera: quindi <strong><code>F3</code> prende anche <code>B4</code> e mangia per primo</strong>, liberando poi <code>B3</code> e <code>B4</code> e sbloccando a cascata il tavolo. Condizione spezzata: <strong>Attesa Circolare</strong>.</p>
</details>
<br/>
