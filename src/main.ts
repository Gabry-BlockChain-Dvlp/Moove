import {Città} from './ICittà';
import {Mezzo, Stato} from './IMezzo';
import {Utente} from './IUtente';

const città = new Città('Roma', 'Italia');

const mezzo1 = new Mezzo(1, 'bicicletta');
const mezzo2 = new Mezzo(2, 'monopattino');
const mezzo3 = new Mezzo(3, 'scooter'); 


città.aggiungiMezzo(mezzo1);
città.aggiungiMezzo(mezzo2);
città.aggiungiMezzo(mezzo3);    
