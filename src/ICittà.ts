import { Mezzo, Stato } from "./IMezzo";

export class Citta {
    private _nome: string;
    private _paese: string;
    private _mezzi: Mezzo[];

    constructor(nome: string, paese: string) {
        this._nome = nome;
        this._paese = paese;
        this._mezzi = [];
    }

    public get nome(): string {
        return this._nome;
    }

    public get paese(): string {
        return this._paese;
    }

    public get mezzi(): Mezzo[] {
        return this._mezzi;
    }

    public aggiungiMezzo(mezzo: Mezzo): void {
        this._mezzi.push(mezzo);
    }

    public getMezziDisponibili(): Mezzo[] {
        return this._mezzi.filter(
            mezzo => mezzo.stato === Stato.DISPONIBILE
        );
    }

    public getMezziInUso(): Mezzo[] {
        return this._mezzi.filter(
            mezzo => mezzo.stato === Stato.IN_USO
        );
    }
}
