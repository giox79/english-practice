# English Practice – suite per GitHub Pages

Sito statico di esercizi di grammatica inglese. Non richiede server, database, build o installazioni.

## Contenuto
- 10 argomenti
- 3 livelli per argomento
- 5 domande a scelta multipla per livello
- 150 domande complessive
- Correzione solo dopo aver completato tutte le domande del singolo esercizio
- Punteggio e spiegazione grammaticale mostrati dopo la consegna
- Possibilità di ripetere l'esercizio
- Stampa dal browser (le spiegazioni vengono escluse dalla stampa)

## Pubblicazione su GitHub Pages
1. Crea un repository GitHub, ad esempio `english-practice`.
2. Carica tutti i file e le cartelle mantenendo la struttura.
3. Apri **Settings → Pages**.
4. In **Build and deployment**, seleziona **Deploy from a branch**.
5. Seleziona il branch `main` e la cartella `/ (root)`, poi salva.
6. Attendi la pubblicazione: GitHub mostrerà l'indirizzo del sito nella sezione Pages.

Il sito è statico e, se il repository è pubblico, sarà pubblicamente accessibile. Non inserire dati personali dello studente.

## Modificare o aggiungere domande
Le domande sono in `assets/exercises.js`. Ogni argomento contiene tre livelli; ogni livello contiene cinque domande. Per ciascuna domanda:
- `q`: testo della frase;
- `options`: tre alternative;
- `correct`: indice della risposta corretta (0 = A, 1 = B, 2 = C);
- `rule`: spiegazione da mostrare dopo la correzione.

## Nota didattica
La suite esclude esercizi autonomi su Present Simple e Present Continuous, come richiesto. Sono inclusi Past Simple, Past Continuous, confronto tra i due, when/while, comparativi, superlativi, should/shouldn't, must/mustn't, going to e pronomi relativi.
