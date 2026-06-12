import { Mezzo, Stato } from "./IMezzo";

export class Utente {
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

    public get id(): number {
        return this._id;
    }

    public get nomeCompleto(): string {
        return `${this._nome} ${this._cognome}`;
    }

    public get mezzo(): Mezzo | undefined {
        return this._mezzo;
    }

    public prenotaMezzo(mezzo: Mezzo, metodoPagamento?: string): void {
        if (mezzo.stato === Stato.DISPONIBILE) {
            this._mezzo = mezzo;
            this._metodoPagamento = metodoPagamento;
            mezzo.assegnaUtente(this);
        } else {
            throw new Error("Il mezzo non e disponibile");
        }
    }
}
