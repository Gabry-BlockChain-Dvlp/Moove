import { Mezzo, Stato } from "./IMezzo";

export class Città {
    private _nome: string;
    private _paese: string;
    private _mezzi: Mezzo[];
    
    constructor(nome: string, paese: string) {
        this._nome = nome;
        this._paese = paese;
        this._mezzi = [];
    }

    public aggiungiMezzo(mezzo: Mezzo): void {
        this._mezzi.push(mezzo);
    }

    getMezziDisponibili(): Mezzo[] {
        return this._mezzi.filter(
            mezzo => mezzo.stato === Stato.DISPONIBILE
        );
    }

}