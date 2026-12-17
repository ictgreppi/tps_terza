---
title: "Esercitazioni Modulo 1 — Codifica dell'Informazione"
description: "Esercizi guidati su carta con soluzioni a scomparsa su conversioni di base, aritmetica binaria, complemento a 2, IEEE 754 e peso dei file multimediali."
---

### Introduzione

Questa scheda raccoglie **6 esercizi teorici guidati su carta** per consolidare i calcoli del **Modulo 1** (`1.1`–`1.12`) in vista della verifica scritta. Prova a risolverli sul quaderno prima di aprire **"Mostra la soluzione"**.

---

### Esercizi Guidati

**1. Conversione Decimale → Binario (`1.4`)**  
Converti in binario il numero decimale `53`<sub>10</sub> utilizzando il metodo delle divisioni successive per `2` e verifica il risultato tramite i pesi posizionali.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>Divisioni successive per 2:<br/>
  <code>53 ÷ 2 = 26</code> (resto <strong>1</strong>)<br/>
  <code>26 ÷ 2 = 13</code> (resto <strong>0</strong>)<br/>
  <code>13 ÷ 2 = 6</code> (resto <strong>1</strong>)<br/>
  <code>6 ÷ 2 = 3</code> (resto <strong>0</strong>)<br/>
  <code>3 ÷ 2 = 1</code> (resto <strong>1</strong>)<br/>
  <code>1 ÷ 2 = 0</code> (resto <strong>1</strong>)<br/>
  Leggendo i resti dal basso verso l'alto: <strong><code>110101</code><sub>2</sub></strong>.<br/>
  <em>Verifica:</em> <code>32 + 16 + 0 + 4 + 0 + 1 = 53</code>.</p>
</details>
<br/>

**2. Conversione Diretta Binario → Esadecimale e Ottale (`1.6`)**  
Converti direttamente (senza passare per la base 10) il numero binario `1101011101`<sub>2</sub> sia in **esadecimale** (base 16) sia in **ottale** (base 8).
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>In Esadecimale (quaterne da destra):</strong> aggiungiamo due zeri a sinistra → <code>0011</code> <code>0101</code> <code>1101</code> → <code>3</code>, <code>5</code>, <code>D</code> → <strong><code>35D</code><sub>16</sub></strong>.<br/>
  <strong>In Ottale (triplette da destra):</strong> aggiungiamo due zeri a sinistra → <code>001</code> <code>101</code> <code>011</code> <code>101</code> → <code>1</code>, <code>5</code>, <code>3</code>, <code>5</code> → <strong><code>1535</code><sub>8</sub></strong>.</p>
</details>
<br/>

**3. Rappresentazione in Complemento a 2 (`1.7`)**  
Rappresenta in **Complemento a 2 su 8 bit** il numero intero relativo `−18`<sub>10</sub>.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>1) Scriviamo <code>+18</code> su 8 bit: <code>00010010</code>.<br/>
  2) Invertiamo tutti i bit (Complemento a 1): <code>11101101</code>.<br/>
  3) Sommiamo <code>+1</code>: <code>11101101 + 1</code> = <strong><code>11101110</code></strong>.<br/>
  <em>Verifica rapida:</em> <code>−128 + 64 + 32 + 8 + 4 + 2 = −18</code>.</p>
</details>
<br/>

**4. Addizione in Complemento a 2 e Controllo Overflow (`1.5`, `1.7`)**  
Calcola `(+35) + (−50)` lavorando in **Complemento a 2 su 8 bit** (intervallo `−128 … +127`) e verifica se si verifica overflow.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>1) <code>+35</code> su 8 bit = <code>00100011</code>.<br/>
  2) <code>+50</code> su 8 bit = <code>00110010</code> → invertito <code>11001101</code> → <code>+1</code> = <code>11001110</code> (<code>−50</code>).<br/>
  3) Sommiamo in colonna: <code>00100011 + 11001110 = <strong>11110001</strong></code>.<br/>
  4) Il bit di segno è <code>1</code> (numero negativo). Per verificarne il valore facciamo il CA2 di <code>11110001</code>: invertito <code>00001110</code>, <code>+1</code> = <code>00001111</code> = <code>15</code> → risultato <strong><code>−15</code></strong>.<br/>
  5) <strong>Nessun overflow</strong>: i due addendi hanno segni opposti e <code>−15</code> rientra pienamente nell'intervallo <code>[−128, +127]</code>.</p>
</details>
<br/>

**5. Decodifica IEEE 754 Singola Precisione (`1.9`)**  
Decodifica in base 10 la stringa **IEEE 754 a 32 bit**: `0 10000001 01000000000000000000000`.
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p>• <strong>Segno:</strong> <code>0</code> → positivo (<code>+</code>).<br/>
  • <strong>Esponente:</strong> <code>10000001</code><sub>2</sub> = <code>129</code> → togliamo il Bias 127: <code>129 − 127 = <strong>+2</strong></code>.<br/>
  • <strong>Mantissa con bit nascosto:</strong> <code>1,01</code><sub>2</sub> = <code>1 + 0,25 = 1,25</code>.<br/>
  • <strong>Valore finale:</strong> <code>+1,25 × 2<sup>2</sup> = <strong>+5</strong></code>.</p>
</details>
<br/>

**6. Codifica IEEE 754 e Peso di un'Immagine Raster (`1.9`, `1.11`)**  
a) Codifica in **IEEE 754 a 32 bit** il numero reale `−6,5`<sub>10</sub>.  
b) Calcola l'occupazione di memoria non compressa (in byte e in MiB) di un'immagine raster `800 × 600` pixel a colori RGB (24 bit per pixel).
<details>
  <summary><strong>Mostra la soluzione</strong></summary>
  <p><strong>a) Codifica di <code>−6,5</code> in IEEE 754 (32 bit):</strong><br/>
  • Segno negativo → <code>S = <strong>1</strong></code>.<br/>
  • Modulo in binario: <code>6,5</code><sub>10</sub> = <code>110,1</code><sub>2</sub>.<br/>
  • Normalizzazione: <code>1,101 × 2<sup>2</sup></code> → esponente reale <code>+2</code>.<br/>
  • Esponente polarizzato: <code>2 + 127 = 129</code> = <strong><code>10000001</code></strong>.<br/>
  • Mantissa (senza il bit nascosto <code>1,</code>): <strong><code>10100000000000000000000</code></strong>.<br/>
  • Stringa finale: <strong><code>1 10000001 10100000000000000000000</code></strong>.<br/><br/>
  <strong>b) Peso immagine <code>800 × 600</code> RGB a 24 bit (3 byte/pixel):</strong><br/>
  <code>800 × 600 = 480.000 pixel</code> → <code>480.000 × 3 byte = <strong>1.440.000 byte</strong></code>.<br/>
  In KiB: <code>1.440.000 / 1.024 = 1.406,25 KiB</code> → in MiB: <code>1.406,25 / 1.024 ≈ <strong>1,37 MiB</strong></code>.</p>
</details>
<br/>
