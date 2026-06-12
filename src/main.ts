import { Citta } from "./ICittà";
import { Mezzo } from "./IMezzo";
import { Utente } from "./IUtente";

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
