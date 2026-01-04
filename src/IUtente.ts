import { Mezzo, Stato } from "./IMezzo";

export class Utente {
    private _id: number;
    private _nome: string;
    private _cognome: string;
    private _mezzo?: Mezzo;

    constructor(id: number, nome: string, cognome: string) {
        this._id = id;
        this._nome = nome;
        this._cognome = cognome;
    }

    public prenotaMezzo(mezzo: Mezzo): void {
        // Verifica che il mezzo sia disponibile
        if (mezzo.stato === Stato.DISPONIBILE) {
            this._mezzo = mezzo;
            mezzo.assegnaUtente(this);
        } else {
            throw new Error("Il mezzo non è disponibile");
        }
    }
}