import type { Utente } from "./IUtente";

export enum Stato {
    DISPONIBILE = "disponibile",
    IN_USO = "in uso"
}

export class Mezzo {
    private _id: number;
    private _type: string;
    private _utente?: Utente;
    private _stato: Stato;

    constructor(id: number, type: string) {
        this._id = id;
        this._type = type;
        this._stato = Stato.DISPONIBILE;
    }

    public get id(): number {
        return this._id;
    }

    public get type(): string {
        return this._type;
    }

    public get utente(): Utente | undefined {
        return this._utente;
    }

    public get stato(): Stato {
        return this._stato;
    }

    public assegnaUtente(utente: Utente): void {
        this._utente = utente;
        this._stato = Stato.IN_USO;
    }
}
