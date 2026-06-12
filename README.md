# Moove - Progetto TypeScript

Moove e un piccolo progetto TypeScript che simula la gestione di un servizio di mobilita condivisa con bici, scooter e monopattini elettrici.

Il progetto mostra come creare mezzi, utenti e citta operative, aggiungere mezzi disponibili a una citta e testare la prenotazione di un mezzo da parte di un utente.

## Funzionalita

- Creazione di mezzi elettrici condivisi.
- Gestione dello stato dei mezzi: `disponibile` o `in uso`.
- Creazione di utenti del servizio.
- Prenotazione di un mezzo disponibile da parte di un utente.
- Creazione di una o piu citta servite da Moove.
- Aggiunta di nuovi mezzi all'elenco dei mezzi disponibili in citta.
- Stampa in console dello stato del servizio.

## Struttura del progetto

```text
.
|-- index.html
|-- combined.js
|-- combined.ts
|-- src
|   |-- ICitta.ts
|   |-- IMezzo.ts
|   |-- IUtente.ts
|   `-- main.ts
`-- tsconfig.json
```

## Classi principali

### `Mezzo`

Rappresenta un mezzo elettrico del servizio, come una bici, uno scooter o un monopattino.

Ogni mezzo contiene:

- `id`
- `type`
- `stato`
- eventuale utente assegnato

### `Utente`

Rappresenta un utente registrato al servizio.

Un utente puo prenotare un mezzo se questo e disponibile.

### `Citta`

Rappresenta una citta in cui Moove opera.

La classe permette di:

- aggiungere mezzi
- leggere i mezzi disponibili
- leggere i mezzi in uso

## Come testare nel browser

Apri il file `index.html` nel browser.

Poi apri la console:

- Chrome o Edge: `F12`
- oppure `Ctrl + Shift + J`

Nella console vedrai:

```text
Mezzi istanziati: [...]
Utenti del servizio: [...]
Stato citta Moove: [...]
```

## Come testare da terminale

Dentro la cartella del progetto puoi eseguire:

```powershell
node combined.js
```

Il comando stampa lo stato dei mezzi, gli utenti creati e la situazione delle citta Moove.

## Scenario di esempio

Il file `main.ts` crea:

- due citta: Roma e Milano
- sei mezzi elettrici tra bici, scooter e monopattini
- due utenti: Mario Rossi e Giulia Bianchi
- due prenotazioni
- un nuovo scooter aggiunto successivamente a Milano

## Obiettivo didattico

Il progetto serve a esercitarsi con:

- classi TypeScript
- enum
- metodi e getter
- composizione tra oggetti
- logica di prenotazione
- test manuale tramite console
