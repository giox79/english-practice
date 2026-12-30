# English Practice – suite per GitHub Pages

Sito statico di esercizi di inglese. Non richiede server, database, build o installazioni.

## Contenuto
- 14 argomenti
- 3 livelli per argomento
- 5 domande a scelta multipla per livello
- 210 domande complessive
- Correzione solo dopo aver completato tutte le domande del singolo esercizio
- Punteggio e spiegazione mostrati dopo la consegna
- Riepilogo dei test svolti, errori e risposte corrette
- Stampa dell'esito e del riepilogo
- Risultati conservati nel browser e dispositivo usato dallo studente

## Argomenti
- Present Simple
- Present Continuous
- Present Simple vs Present Continuous
- Past Simple
- Past Continuous
- Past Simple vs Past Continuous
- When e While
- Comparativi
- Superlativi
- Should / Shouldn't
- Must / Mustn't
- Going to
- Pronomi relativi
- Jobs and Professions

## Jobs and Professions
Gli esercizi verificano il riconoscimento di: factory worker, plumber, doctor, police officer, scientist, firefighter, lawyer, journalist, engineer, hairdresser, waiter, waitress e office worker. Le professioni sono presentate attraverso descrizioni di mansioni, luoghi di lavoro e strumenti.

## Pubblicazione su GitHub Pages
1. Carica tutti i file e le cartelle mantenendo la struttura.
2. Apri **Settings → Pages**.
3. In **Build and deployment**, seleziona **Deploy from a branch**.
4. Seleziona il branch `main` e la cartella `/ (root)`, poi salva.
5. Attendi la pubblicazione: GitHub mostrerà l'indirizzo del sito nella sezione Pages.

Il sito è statico e, se il repository è pubblico, sarà pubblicamente accessibile. Non inserire dati personali dello studente.

## Modificare o aggiungere domande
Le domande sono in `assets/exercises.js`. Ogni argomento contiene tre livelli; ogni livello contiene cinque domande. Per ciascuna domanda:
- `q`: testo della domanda;
- `options`: tre alternative;
- `correct`: indice della risposta corretta (0 = A, 1 = B, 2 = C);
- `rule`: spiegazione mostrata dopo la correzione.

## Nota sui risultati
Il riepilogo viene conservato in `localStorage` del browser. Rimane disponibile sullo stesso browser e dispositivo, ma non viene sincronizzato tra dispositivi o inviato a un server.


## Novità versione 5
- Aggiunto l’argomento **Trova l’errore**, con 3 livelli da 5 domande.
- Allenamento mirato su Past Simple e Present Simple (domande e negazioni), più Past Continuous, Present Continuous, should e going to.
- La correzione resta differita: soluzioni e spiegazioni sono mostrate solo dopo aver completato tutte le domande.
