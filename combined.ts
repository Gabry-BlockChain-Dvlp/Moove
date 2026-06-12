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
        this._stato = Stato.DISPONIBILE;
    }

    get id(): number {
        return this._id;
    }

    get type(): string {
        return this._type;
    }

    get stato(): Stato {
        return this._stato;
    }

    get utente(): Utente | undefined {
        return this._utente;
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

    get id(): number {
        return this._id;
    }

    get nomeCompleto(): string {
        return `${this._nome} ${this._cognome}`;
    }

    get mezzo(): Mezzo | undefined {
        return this._mezzo;
    }

    prenotaMezzo(mezzo: Mezzo, metodoPagamento?: string): void {
        if (mezzo.stato === Stato.DISPONIBILE) {
            this._mezzo = mezzo;
            this._metodoPagamento = metodoPagamento;
            mezzo.assegnaUtente(this);
        } else {
            throw new Error("Il mezzo non e disponibile");
        }
    }
}

class Citta {
    private _nome: string;
    private _paese: string;
    private _mezzi: Mezzo[];

    constructor(nome: string, paese: string) {
        this._nome = nome;
        this._paese = paese;
        this._mezzi = [];
    }

    get nome(): string {
        return this._nome;
    }

    get paese(): string {
        return this._paese;
    }

    get mezzi(): Mezzo[] {
        return this._mezzi;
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

const descriviMezzo = (mezzo: Mezzo) => ({
    id: mezzo.id,
    type: mezzo.type,
    stato: mezzo.stato,
    utente: mezzo.utente?.nomeCompleto ?? "nessuno"
});

const descriviCitta = (citta: Citta) => ({
    nome: citta.nome,
    paese: citta.paese,
    mezziDisponibili: citta.getMezziDisponibili().map(descriviMezzo),
    mezziInUso: citta.getMezziInUso().map(descriviMezzo)
});

const roma = new Citta("Roma", "Italia");
const milano = new Citta("Milano", "Italia");

const biciRoma = new Mezzo(1, "bici elettrica");
const scooterRoma = new Mezzo(2, "scooter elettrico");
const monopattinoRoma = new Mezzo(3, "monopattino elettrico");
const biciMilano = new Mezzo(4, "bici elettrica");
const monopattinoMilano = new Mezzo(5, "monopattino elettrico");

roma.aggiungiMezzo(biciRoma);
roma.aggiungiMezzo(scooterRoma);
roma.aggiungiMezzo(monopattinoRoma);
milano.aggiungiMezzo(biciMilano);
milano.aggiungiMezzo(monopattinoMilano);

const mario = new Utente(101, "Mario", "Rossi");
const giulia = new Utente(102, "Giulia", "Bianchi");

mario.prenotaMezzo(biciRoma, "carta di credito");
giulia.prenotaMezzo(monopattinoMilano, "paypal");

const scooterMilano = new Mezzo(6, "scooter elettrico");
milano.aggiungiMezzo(scooterMilano);

console.log("Mezzi istanziati:", JSON.stringify([
    biciRoma,
    scooterRoma,
    monopattinoRoma,
    biciMilano,
    monopattinoMilano,
    scooterMilano
].map(descriviMezzo), null, 2));

console.log("Utenti del servizio:", JSON.stringify([
    { id: mario.id, nome: mario.nomeCompleto, mezzoPrenotato: mario.mezzo?.id ?? "nessuno" },
    { id: giulia.id, nome: giulia.nomeCompleto, mezzoPrenotato: giulia.mezzo?.id ?? "nessuno" }
], null, 2));

console.log("Stato citta Moove:", JSON.stringify([roma, milano].map(descriviCitta), null, 2));
