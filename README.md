# Canta che ti passa!

Gioco musicale da 1 a 10 giocatori, pensato per un telefono condiviso. Estrai una parola in italiano e in inglese e canta una canzone che la contiene esattamente.

- +1 se la risposta è corretta.
- −1 se prendi il microfono ma sbagli o non ti viene in mente una canzone.
- Nessuna variazione se non prendi il microfono. Il punteggio minimo è zero.
- I giocatori possono riprovare con la stessa parola. Vince chi ha più punti.

## Pubblicazione su GitHub Pages

1. Accedi a https://github.com/new e crea un repository pubblico chiamato `canta-che-ti-passa`.
2. Carica i file `index.html`, `style.css`, `words.js`, `game.js`, `microfono.svg` e, facoltativamente, questo README nella radice del repository. Non caricare soltanto lo ZIP: estrailo prima. Conferma con **Commit changes**.
3. Apri **Settings > Pages**.
4. In **Build and deployment**, seleziona **Deploy from a branch**, il branch `main` (o il branch effettivamente creato) e la cartella **/(root)**. Clicca **Save**.
5. Quando la pubblicazione è terminata, copia il link mostrato nella stessa pagina. In genere è `https://NOMEUTENTE.github.io/canta-che-ti-passa/`.

Guida ufficiale: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## File

- `index.html`: struttura del sito.
- `style.css`: veste grafica responsive, chiara e scura.
- `words.js`: le 200 coppie italiano/inglese.
- `game.js`: giocatori, estrazione casuale, punteggi, classifica e salvataggio.
- `microfono.svg`: icona originale del microfono verde e nero.

Non sono necessari un server, una banca dati, account dei giocatori o librerie esterne. La partita è salvata nel browser, sullo stesso dispositivo, non condivisa tra dispositivi. Le foto di famiglia non sono incluse nel sito pubblico.

Per provare il gioco offline sul computer, estrai i file nella stessa cartella e apri `index.html` in un browser.
