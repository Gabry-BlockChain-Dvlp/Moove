// Definizione dell'enum Stato
enum Stato {
    DISPONIBILE = "disponibile",
    IN_USO = "in uso"
}


class Mezzo {
    private _id: number;
    private _type: string;
    private _stato: Stato;
    private _utente?: Utente;

    constructor(id: number, type: string) {
        this._id = id;
        this._type = type;
        this._stato = Stato.DISPONIBILE; // inizialmente disponibile
    }

    get stato(): Stato {
        return this._stato;
    }

    assegnaUtente(utente: Utente): void {
        this._utente = utente;
        this._stato = Stato.IN_USO; 
    }
}


class Utente {
    private _id: number;
    private _nome: string;
    private _cognome: string;
    private _mezzo?: Mezzo;
    private _metodoPagamento?: string;

    constructor(id: number, nome: string, cognome: string) {
        this._id = id;
        this._nome = nome;
        this._cognome = cognome;
    }

    prenotaMezzo(mezzo: Mezzo, metodoPagamento?: string): void {
        // Verifica che il mezzo sia disponibile
        if (mezzo.stato === Stato.DISPONIBILE) {
            this._mezzo = mezzo;
            this._metodoPagamento = metodoPagamento;
            mezzo.assegnaUtente(this);
        } else {
            throw new Error("Il mezzo non è disponibile");
        }
    }
}

class Città {
    private _nome: string;
    private _paese: string;
    private _mezzi: Mezzo[];

    constructor(nome: string, paese: string) {
        this._nome = nome;
        this._paese = paese;
        this._mezzi = [];
    }

    aggiungiMezzo(mezzo: Mezzo): void {
        this._mezzi.push(mezzo);
    }

    getMezziDisponibili(): Mezzo[] {
        return this._mezzi.filter(mezzo => mezzo.stato === Stato.DISPONIBILE);
    }

    getMezziInUso(): Mezzo[] {
        return this._mezzi.filter(mezzo => mezzo.stato === Stato.IN_USO);
    }
}


const città = new Città('Roma', 'Italia');
const mezzo1 = new Mezzo(1, 'bicicletta');
const mezzo2 = new Mezzo(2, 'monopattino');
const mezzo3 = new Mezzo(3, 'scooter');

città.aggiungiMezzo(mezzo1);
città.aggiungiMezzo(mezzo2);
città.aggiungiMezzo(mezzo3);

const utente1 = new Utente(43567, 'Mario', 'Rossi');
utente1.prenotaMezzo(mezzo1, 'carta di credito');

const città2 = new Città('Milano', 'Italia');

città2.aggiungiMezzo(mezzo1);
città2.aggiungiMezzo(mezzo2);
città2.aggiungiMezzo(mezzo3);

const utente2 = new Utente(43568, 'Giuseppe', 'Verdi');
utente2.prenotaMezzo(mezzo2, 'paypal');

console.log('Mezzi disponibili a Roma:', città.getMezziDisponibili());
console.log('Mezzi in uso:', città.getMezziInUso());
console.log('Mezzi disponibili a Milano:', città2.getMezziDisponibili());
console.log('Città coperte dal servizio di sharing:', [città, città2]);