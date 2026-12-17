---
title: "Esercitazioni Modulo 4 — Gestione della Memoria"
description: "Esercizi guidati su carta con soluzioni a scomparsa su MMU Base/Limite, First/Best/Worst Fit, paginazione, Page Replacement (FIFO vs LRU) e memoria virtuale."
---

### Introduzione

Questa scheda raccoglie **5 esercizi teorici guidati su carta** sul **Modulo 4** (`4.1`–`4.6`), dedicati alla protezione hardware della memoria, all'allocazione contigua, alla traduzione di indirizzi in paginazione e al confronto tra algoritmi di rimpiazzamento delle pagine.

---

### Esercizi Guidati

**1. Protezione Hardware MMU: Registri Base e Limite (`4.1`)**  
Un processo è caricato in RAM con registro `Base = 12.000` e registro `Limite = 4.500`. Calcola l'indirizzo fisico corrispondente (oppure segnala l'eccezione) per i tre indirizzi logici: `1.250`, `4.499` e `4.600`.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>La MMU controlla sempre che <code>0 ≤ indirizzo_logico &lt; Limite</code> prima di sommare <code>Base</code>:<br/>
  • <strong><code>1.250</code>:</strong> <code>1.250 &lt; 4.500</code> (valido) → indirizzo fisico = <code>12.000 + 1.250 = <strong>13.250</strong></code>.<br/>
  • <strong><code>4.499</code>:</strong> <code>4.499 &lt; 4.500</code> (ultimo byte valido!) → indirizzo fisico = <code>12.000 + 4.499 = <strong>16.499</strong></code>.<br/>
  • <strong><code>4.600</code>:</strong> <code>4.600 ≥ 4.500</code> → <strong>ERRORE / TRAP di violazione di memoria</strong> (il SO blocca l'accesso illegale e termina il processo).</p>
</details>
<br/>

**2. Allocazione Contigua: First Fit, Best Fit e Worst Fit (`4.3`)**  
In RAM sono disponibili 4 blocchi liberi distinti (al massimo un processo per blocco): `B1 = 200 KB`, `B2 = 500 KB`, `B3 = 120 KB`, `B4 = 350 KB`. Arrivano in ordine tre processi: `P1 = 180 KB`, `P2 = 100 KB`, `P3 = 250 KB`. Confronta l'esito delle tre strategie e individua dove compare la *frammentazione esterna*.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>• <strong>First Fit:</strong> <code>P1 (180) → B1 (200)</code>; <code>P2 (100) → B2 (500)</code>; <code>P3 (250) → B4 (350)</code>. <strong>Tutti e 3 allocati</strong> (resta libero B3 = 120 KB).<br/>
  • <strong>Best Fit:</strong> <code>P1 (180) → B1 (200)</code>; <code>P2 (100) → B3 (120)</code>; <code>P3 (250) → B4 (350)</code>. <strong>Tutti e 3 allocati</strong> e resta intatto il blocco grande <code>B2 = 500 KB</code> per futuri processi!<br/>
  • <strong>Worst Fit:</strong> <code>P1 (180) → B2 (500)</code>; <code>P2 (100) → B4 (350)</code>; <code>P3 (250)</code> → <strong>NON allocabile!</strong> Rimangono liberi <code>B1 (200) + B3 (120) = 320 KB</code> totali (&gt; 250 KB), ma non contigui: classico caso di <strong>frammentazione esterna</strong>.</p>
</details>
<br/>

**3. Traduzione di Indirizzi nella Paginazione (`4.4`)**  
In un sistema a paginazione con dimensione di pagina pari a `4.096 byte` (`4 KiB`), la Page Table di un processo contiene: `Pagina 0 → Frame 3`, `Pagina 1 → Frame 7`, `Pagina 2 → Frame 1`. Traduci in indirizzo fisico i due indirizzi logici `9.000` e `4.500`.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>Indirizzo logico <code>9.000</code>:</strong><br/>
  • <code>p = 9.000 div 4.096 = <strong>2</strong></code>; <code>d = 9.000 mod 4.096 = 9.000 − 8.192 = <strong>808</strong></code>.<br/>
  • Dalla Page Table: Pagina 2 → <strong>Frame 1</strong>.<br/>
  • Indirizzo fisico = <code>1 × 4.096 + 808 = <strong>4.904</strong></code>.<br/><br/>
  <strong>Indirizzo logico <code>4.500</code>:</strong><br/>
  • <code>p = 4.500 div 4.096 = <strong>1</strong></code>; <code>d = 4.500 mod 4.096 = 4.500 − 4.096 = <strong>404</strong></code>.<br/>
  • Dalla Page Table: Pagina 1 → <strong>Frame 7</strong>.<br/>
  • Indirizzo fisico = <code>7 × 4.096 + 404 = 28.672 + 404 = <strong>29.076</strong></code>.</p>
</details>
<br/>

**4. Page Replacement: Confronto FIFO vs LRU su 3 Frame (`4.6`)**  
Un processo dispone di **3 frame** in RAM inizialmente vuoti ed effettua la seguente sequenza di 11 richieste di pagina: `1, 2, 3, 1, 2, 4, 1, 2, 5, 1, 2`. Simula passo-passo **FIFO** e **LRU** e confronta il numero totale di **Page Fault**.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>FIFO (sostituisce la pagina caricata prima, ignorando gli usi recenti):</strong><br/>
  <code>1</code> PF <code>[1]</code> → <code>2</code> PF <code>[1,2]</code> → <code>3</code> PF <code>[1,2,3]</code> → <code>1</code> Hit → <code>2</code> Hit → <code>4</code> PF <code>[4,2,3]</code> (esce 1!) → <code>1</code> PF <code>[4,1,3]</code> (esce 2!) → <code>2</code> PF <code>[4,1,2]</code> (esce 3) → <code>5</code> PF <code>[5,1,2]</code> (esce 4) → <code>1</code> Hit → <code>2</code> Hit.<br/>
  Totale FIFO: <strong>7 Page Fault</strong> (4 Hit).<br/><br/>
  <strong>LRU (sostituisce la pagina usata meno di recente):</strong><br/>
  <code>1</code> PF <code>[1]</code> → <code>2</code> PF <code>[1,2]</code> → <code>3</code> PF <code>[1,2,3]</code> → <code>1</code> Hit → <code>2</code> Hit → <code>4</code> PF <code>[1,2,4]</code> (esce 3, la meno recente!) → <code>1</code> Hit → <code>2</code> Hit → <code>5</code> PF <code>[1,2,5]</code> (esce 4!) → <code>1</code> Hit → <code>2</code> Hit.<br/>
  Totale LRU: <strong>5 Page Fault</strong> (6 Hit) — <strong>LRU batte nettamente FIFO</strong> perché sfrutta la località temporale tenendo in RAM le pagine calde <code>1</code> e <code>2</code>!</p>
</details>
<br/>

**5. Memoria Virtuale: Bit di Modifica (*Dirty Bit*) e *Thrashing* (`4.5`, `4.6`)**  
a) Durante un *Page Fault*, il SO deve rimpiazzare una pagina vittima. Che differenza fa per il disco se il suo **bit di modifica (*Dirty Bit*)** vale `0` oppure `1`?  
b) Un PC con 4 GB di RAM apre 25 applicazioni pesanti insieme: il disco lavora al 100% ma la CPU è quasi ferma e il sistema sembra congelato. Come si chiama questo fenomeno e come lo si risolve?
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>a) Dirty Bit:</strong> se vale <code>0</code> la pagina in RAM è identica alla copia su disco, quindi il SO può sovrascriverla subito senza scrivere nulla (risparmiando un'operazione lenta di I/O). Se vale <code>1</code> è stata modificata e va prima salvata su disco (<em>swap-out</em>) prima di caricare la nuova pagina.<br/><br/>
  <strong>b) Thrashing:</strong> la somma dei <em>Working Set</em> dei processi supera la RAM fisica disponibile, quindi il sistema passa quasi tutto il tempo a gestire continui Page Fault (swapping forsennato). Si risolve riducendo il grado di multiprogrammazione (chiudendo o sospendendo processi) oppure aumentando la RAM.</p>
</details>
<br/>
