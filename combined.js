
var Stato;
(function (Stato) {
    Stato["DISPONIBILE"] = "disponibile";
    Stato["IN_USO"] = "in uso";
})(Stato || (Stato = {}));

var Mezzo = /** @class */ (function () {
    function Mezzo(id, type) {
        this._id = id;
        this._type = type;
        this._stato = Stato.DISPONIBILE; // inizialmente disponibile
    }
    Object.defineProperty(Mezzo.prototype, "stato", {
        get: function () {
            return this._stato;
        },
        enumerable: false,
        configurable: true
    });
    Mezzo.prototype.assegnaUtente = function (utente) {
        this._utente = utente;
        this._stato = Stato.IN_USO;
    };
    return Mezzo;
}());

var Utente = /** @class */ (function () {
    function Utente(id, nome, cognome) {
        this._id = id;
        this._nome = nome;
        this._cognome = cognome;
    }
    Utente.prototype.prenotaMezzo = function (mezzo, metodoPagamento) {
        // Verifica che il mezzo sia disponibile
        if (mezzo.stato === Stato.DISPONIBILE) {
            this._mezzo = mezzo;
            this._metodoPagamento = metodoPagamento;
            mezzo.assegnaUtente(this);
        }
        else {
            throw new Error("Il mezzo non è disponibile");
        }
    };
    return Utente;
}());

var Città = /** @class */ (function () {
    function Città(nome, paese) {
        this._nome = nome;
        this._paese = paese;
        this._mezzi = [];
    }
    Città.prototype.aggiungiMezzo = function (mezzo) {
        this._mezzi.push(mezzo);
    };
    Città.prototype.getMezziDisponibili = function () {
        return this._mezzi.filter(function (mezzo) { return mezzo.stato === Stato.DISPONIBILE; });
    };
    Città.prototype.getMezziInUso = function () {
        return this._mezzi.filter(function (mezzo) { return mezzo.stato === Stato.IN_USO; });
    };
    return Città;
}());

var città = new Città('Roma', 'Italia');
var mezzo1 = new Mezzo(1, 'bicicletta');
var mezzo2 = new Mezzo(2, 'monopattino');
var mezzo3 = new Mezzo(3, 'scooter');
città.aggiungiMezzo(mezzo1);
città.aggiungiMezzo(mezzo2);
città.aggiungiMezzo(mezzo3);
var utente1 = new Utente(43567, 'Mario', 'Rossi');
utente1.prenotaMezzo(mezzo1, 'carta di credito');
var città2 = new Città('Milano', 'Italia');
città2.aggiungiMezzo(mezzo1);
città2.aggiungiMezzo(mezzo2);
città2.aggiungiMezzo(mezzo3);
var utente2 = new Utente(43568, 'Giuseppe', 'Verdi');
utente2.prenotaMezzo(mezzo2, 'paypal');
console.log('Mezzi disponibili a Roma:', città.getMezziDisponibili());
console.log('Mezzi in uso:', città.getMezziInUso());
console.log('Mezzi disponibili a Milano:', città2.getMezziDisponibili());
console.log('Città coperte dal servizio di sharing:', [città, città2]);
