---
title: "3 Ripasso Generale (Moduli 3.1 - 3.9)"
description: "Test di autovalutazione teorico a risposte aperte sui concetti chiave del Modulo 3 (Gestione dei Processi, Interruzioni, Scheduling, Semafori e Deadlock)."
---

### Introduzione

Avete completato l'Unità 3. Qui sotto trovate 32 domande teoriche a risposta aperta suddivise per sezione: provate a rispondere a voce alta o sul quaderno prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Programmi, Processi e Interruzioni (Moduli 3.1 – 3.2)

**1. Qual è la differenza fondamentale tra un programma e un processo, e che relazione numerica esiste tra loro?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>programma</strong> è un'entità statica e passiva (file eseguibile su disco); il <strong>processo</strong> è un'entità dinamica e attiva (programma caricato in RAM in corso di esecuzione con risorse assegnate). La relazione è <strong>uno a molti</strong>: dallo stesso programma possono nascere più processi distinti contemporaneamente.</p>
</details>
<br/>

**2. Quali sono le 4 sezioni principali dello spazio di memoria di un processo e in che direzione crescono Heap e Stack?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Testo (Codice)</strong> in sola lettura per le istruzioni macchina; <strong>Dati</strong> per variabili globali e costanti; <strong>Heap</strong> per l'allocazione dinamica (cresce verso indirizzi alti); <strong>Stack</strong> (LIFO) per chiamate di funzione, parametri e variabili locali (cresce verso indirizzi bassi, in direzione opposta allo Heap).</p>
</details>
<br/>

**3. Perché il meccanismo delle interruzioni supera l'inefficienza del polling?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Nel <strong>polling</strong> la CPU spreca cicli di calcolo interrogando continuamente una periferica lenta (attesa attiva); con le <strong>interruzioni</strong> la CPU svolge altro lavoro ed è la periferica stessa ad avvisarla con un segnale elettrico appena è pronta.</p>
</details>
<br/>

**4. Distingui interruzioni hardware (asincrone) e interruzioni software (sincrone), facendo esempi per ciascuna.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Le <strong>interruzioni hardware</strong> sono esterne e asincrone (pressione tasto, completamento disco, timer, NMI per guasti gravi). Le <strong>interruzioni software</strong> sono interne e sincrone, legate all'istruzione corrente: comprendono <em>eccezioni</em> (divisione per zero, violazione memoria) e <em>System Call / Trap</em> intenzionali.</p>
</details>
<br/>

**5. Descrivi le 5 fasi del ciclo hardware-software di gestione di un'interruzione.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) Riconoscimento richiesta al termine di <em>Execute</em> e conferma INTA; 2) Salvataggio automatico di <strong>PC</strong> e <strong>PSW</strong> sullo stack di sistema; 3) Lookup dell'indirizzo nel <strong>Vettore delle Interruzioni</strong>; 4) Esecuzione della routine di servizio (<strong>ISR</strong>); 5) Ripristino di PSW e PC dallo stack tramite istruzione <strong><code>IRET</code></strong>.</p>
</details>
<br/>

#### Sezione 2: Stati, Transizioni, PCB e Context Switch (Moduli 3.3 – 3.4)

**6. Elenca e spiega i 5 stati fondamentali del ciclo di vita di un processo.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>New</strong> (in creazione), <strong>Ready</strong> (in RAM, pronto in coda per la CPU), <strong>Running</strong> (in esecuzione sulla CPU), <strong>Waiting</strong> (bloccato in attesa di I/O o evento), <strong>Terminated</strong> (concluso, risorse rilasciate).</p>
</details>
<br/>

**7. Qual è la differenza tra stato Ready e stato Waiting?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un processo <strong>Ready</strong> ha tutto ciò che gli serve per avanzare e aspetta solo che la CPU si liberi; un processo <strong>Waiting</strong> non potrebbe usare la CPU neppure se fosse libera perché attende un evento esterno (es. dato dal disco).</p>
</details>
<br/>

**8. Quali eventi provocano rispettivamente le transizioni `Running → Ready` e `Running → Waiting`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>Running → Ready</code> è provocata da una prelazione forzata (scadenza del <em>time slice</em> del timer o arrivo di un processo a priorità superiore). <code>Running → Waiting</code> avviene quando il processo richiede un'operazione di I/O o attende un evento.</p>
</details>
<br/>

**9. Perché un processo non passa mai direttamente dallo stato `Waiting` allo stato `Running`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché al completamento dell'I/O la CPU è quasi certamente occupata da un altro processo: il processo sbloccato deve quindi entrare sempre nella <em>Ready Queue</em> (stato <strong>Ready</strong>) e attendere il turno deciso dallo scheduler.</p>
</details>
<br/>

**10. Cosa sono gli stati *Suspended* (sospesi) e a quale meccanismo sono legati?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Sono legati allo <strong>swapping</strong>: quando la RAM è satura, il SO sposta temporaneamente su disco processi bloccati (<em>Blocked/Suspended</em>). Se il loro I/O finisce mentre sono su disco diventano <em>Ready/Suspended</em> finché non vengono ricaricati in RAM.</p>
</details>
<br/>

**11. Che cos'è il PCB (Process Control Block) e quali informazioni contiene?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È la struttura dati del Kernel che descrive ogni processo. Contiene: PID, stato corrente, contesto hardware (PC, PSW, registri CPU), priorità e puntatori di coda, informazioni sulla memoria (Base/Limite o Page Table) ed elenco di file/risorse I/O.</p>
</details>
<br/>

**12. Come gestisce il Sistema Operativo la Ready Queue e le Device Queues?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Senza spostare i dati del programma in RAM: si limita a collegare e spostare i puntatori dei <strong>PCB</strong> tra la <em>Ready Queue</em> (processi pronti) e le diverse <em>Device Queues</em> (una per ogni dispositivo di I/O).</p>
</details>
<br/>

**13. Spiega cos'è il Context Switch e perché rappresenta un overhead.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>Context Switch</strong> è il salvataggio dei registri CPU nel PCB del processo uscente e il caricamento di quelli del processo entrante. È <strong>overhead puro</strong> perché durante questa fase la CPU non esegue istruzioni utili ai programmi utente e si perde parte del beneficio della Cache.</p>
</details>
<br/>

#### Sezione 3: I Thread e il Multithreading (Modulo 3.5)

**14. Che cos'è un thread e perché viene chiamato "processo leggero"?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È l'unità minima di esecuzione a cui il SO assegna la CPU all'interno di un processo. È "leggero" perché condivide lo spazio di memoria e le risorse del processo padre, risultando molto più rapido da creare e commutare rispetto a un intero processo.</p>
</details>
<br/>

**15. Quali risorse sono condivise tra i thread di uno stesso processo e quali sono invece private?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Condivise:</strong> area Testo (codice), area Dati globali, Heap, file aperti e risorse di sistema. <strong>Private:</strong> Thread ID, Program Counter (PC), registri CPU e Stack locale.</p>
</details>
<br/>

**16. Elenca i 4 vantaggi principali del multithreading.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) <strong>Reattività</strong> (l'interfaccia risponde mentre un altro thread fa I/O); 2) <strong>Condivisione diretta</strong> dei dati; 3) <strong>Economia</strong> (creazione e context switch leggeri); 4) <strong>Scalabilità</strong> (vero parallelismo su CPU multi-core SMP).</p>
</details>
<br/>

**17. Confronta User-Level Thread (ULT) e Kernel-Level Thread (KLT).**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Gli <strong>ULT</strong> sono gestiti da librerie utente (rapidissimi, ma invisibili al Kernel: se un thread si blocca su I/O blocca tutto il processo e non sfruttano il multi-core). I <strong>KLT</strong> sono gestiti dal Kernel (leggermente più costosi, ma se uno si blocca gli altri proseguono e girano in parallelo su più core).</p>
</details>
<br/>

**18. Qual è il principale rischio della memoria condivisa tra thread rispetto all'isolamento dei processi?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un accesso non coordinato alle variabili condivise può corrompere i dati (<em>Race Condition</em>), e un errore grave di un singolo thread provoca il crash dell'<strong>intero processo</strong> (mentre processi separati sono isolati tra loro).</p>
</details>
<br/>

#### Sezione 4: Schedulazione e Algoritmi di Scheduling (Moduli 3.6 – 3.7)

**19. Spiega il ruolo dei tre livelli di scheduler: lungo, medio e breve termine.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Lungo termine:</strong> sceglie quali job ammettere in RAM (grado di multiprogrammazione). <strong>Medio termine:</strong> gestisce lo swapping RAM ↔ Disco se la memoria è sovraccarica. <strong>Breve termine (CPU scheduler):</strong> sceglie ogni pochi millisecondi il prossimo processo pronto a cui dare la CPU.</p>
</details>
<br/>

**20. Che differenza c'è tra CPU Scheduler e Dispatcher?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Lo <strong>scheduler</strong> prende la decisione logica su quale processo eseguire; il <strong>dispatcher</strong> attua fisicamente la decisione eseguendo il Context Switch, passando in User Mode e saltando al PC del nuovo processo.</p>
</details>
<br/>

**21. Distingui scheduling Preemptive e Non-Preemptive.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Nel <strong>Non-Preemptive</strong> il processo rilascia la CPU solo volontariamente (terminazione o I/O); nel <strong>Preemptive</strong> il SO può interromperlo forzatamente (es. scadenza quantum o arrivo di processo più prioritario) per garantire reattività.</p>
</details>
<br/>

**22. Definisci Throughput, Turnaround Time, Waiting Time e Response Time.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Throughput:</strong> processi completati per unità di tempo. <strong>Turnaround Time (TT):</strong> tempo totale da arrivo a completamento. <strong>Waiting Time (WT):</strong> tempo totale passato fermo in Ready Queue (<code>TT − CPU Burst</code>). <strong>Response Time (RT):</strong> tempo dall'invio della richiesta alla prima risposta.</p>
</details>
<br/>

**23. Come funziona FCFS e cos'è il *convoy effect*?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>FCFS</strong> (First-Come, First-Served) esegue i processi in rigoroso ordine di arrivo (FIFO, non-preemptive). Il <strong>convoy effect</strong> si verifica quando un processo molto lungo arriva per primo e costringe molti processi brevi ad aspettare a lungo dietro di lui.</p>
</details>
<br/>

**24. Perché SJF è teoricamente ottimale ma difficile da applicare esattamente nella realtà?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché scegliendo sempre il CPU burst più corto garantisce il <strong>Waiting Time medio minimo possibile</strong>, ma nella realtà il SO non conosce in anticipo la durata esatta dei burst futuri e deve stimarla.</p>
</details>
<br/>

**25. Che cos'è la *starvation* nello scheduling a priorità e come la risolve l'*aging*?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>starvation</strong> si ha quando processi a bassa priorità aspettano all'infinito perché scavalcati da continui arrivi ad alta priorità. L'<strong>aging</strong> aumenta progressivamente la priorità dei processi in attesa col passare del tempo, assicurando che vengano eseguiti.</p>
</details>
<br/>

**26. Spiega come funziona Round Robin e cosa succede se il Time Quantum `q` è troppo grande o troppo piccolo.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Assegna a turno la CPU a ogni processo in coda per al massimo <code>q</code> millisecondi, rimettendo in fondo chi non ha terminato. Se <code>q</code> è <strong>troppo grande</strong> degenera in FCFS; se è <strong>troppo piccolo</strong> esplode l'overhead dovuto ai continui Context Switch.</p>
</details>
<br/>

#### Sezione 5: Concorrenza, Mutua Esclusione, Semafori e Deadlock (Moduli 3.8 – 3.9)

**27. Che cos'è una *Race Condition* e come può verificarsi durante un aggiornamento di una variabile condivisa?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È un'anomalia in cui il risultato finale dipende dall'ordine imprevedibile di esecuzione di processi concorrenti. Poiché un'operazione come <code>saldo = saldo - 50</code> si scompone in <code>LOAD → SUB → STORE</code>, un <em>Context Switch</em> a metà consente a due processi di leggere lo stesso vecchio valore e sovrascriversi a vicenda (<em>Lost Update</em>).</p>
</details>
<br/>

**28. Cosa sono la Sezione Critica e la Mutua Esclusione, e quali 3 requisiti deve soddisfare una soluzione corretta?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La <strong>Sezione Critica</strong> è il tratto di codice che accede a una risorsa condivisa; la <strong>Mutua Esclusione</strong> impone che al massimo un processo alla volta vi entri. I 3 requisiti sono: <strong>1) Mutua Esclusione</strong>, <strong>2) Progresso</strong> (nessun rinvio infinito se la risorsa è libera), <strong>3) Attesa Limitata</strong> (nessun processo resta in starvation).</p>
</details>
<br/>

**29. Come funzionano i semafori di Dijkstra (`P(S)` e `V(S)`) e che differenza c'è tra semaforo binario e contatore?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>P(S)</code> (<em>wait</em>) decrementa <code>S</code> se <code>S &gt; 0</code> oppure blocca il processo in stato <code>Waiting</code> nella coda del semaforo se <code>S == 0</code> (senza <em>busy waiting</em>); <code>V(S)</code> (<em>signal</em>) incrementa <code>S</code> e sveglia un processo in attesa. Un <strong>semaforo binario</strong> (valore iniziale <code>1</code>) protegge una singola risorsa; un <strong>semaforo contatore</strong> (valore iniziale <code>N</code>) gestisce <code>N</code> risorse identiche.</p>
</details>
<br/>

**30. Elenca le 4 condizioni necessarie di Coffman per il *Deadlock* e spiega come funziona la prevenzione.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Le 4 condizioni di Coffman sono: <strong>1) Mutua Esclusione</strong>, <strong>2) Possesso e Attesa</strong> (<em>Hold and Wait</em>), <strong>3) Non-Prelazione</strong>, <strong>4) Attesa Circolare</strong>. Poiché devono valere tutte contemporaneamente, per prevenire il Deadlock basta impedire <strong>anche una sola</strong> delle quattro condizioni.</p>
</details>
<br/>

**31. Distingui chiaramente *Deadlock*, *Starvation* e *Livelock*.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Nel <strong>Deadlock</strong> tutti i processi del ciclo sono fermi in <code>Waiting</code> e nessuno progredisce mai; nella <strong>Starvation</strong> il sistema avanza regolarmente ma un singolo processo non riesce mai a ottenere risorse; nel <strong>Livelock</strong> i processi non sono fermi ma continuano a cambiare stato rispondendosi a vicenda senza compiere lavoro utile.</p>
</details>
<br/>

**32. Esponi il problema dei Cinque Filosofi a Cena e descrivi due soluzioni classiche che impediscono il Deadlock.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Cinque filosofi attorno a un tavolo condividono cinque forchette e ne servono due (sinistra e destra) per mangiare: se tutti prendono insieme la sinistra si genera <strong>Attesa Circolare (Deadlock)</strong>. Due soluzioni classiche sono: <strong>1) Il Cameriere</strong> (semaforo contatore a <code>N − 1 = 4</code> posti, così almeno uno trova sempre due forchette libere); <strong>2) Soluzione Asimmetrica</strong> (<code>F0</code>–<code>F3</code> prendono prima sinistra poi destra, mentre <code>F4</code> inverte l'ordine spezzando l'anello di attesa circolare).</p>
</details>
<br/>
