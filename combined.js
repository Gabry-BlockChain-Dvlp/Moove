var Stato;
(function (Stato) {
    Stato["DISPONIBILE"] = "disponibile";
    Stato["IN_USO"] = "in uso";
})(Stato || (Stato = {}));

var Mezzo = (function () {
    function Mezzo(id, type) {
        this._id = id;
        this._type = type;
        this._stato = Stato.DISPONIBILE;
    }

    Object.defineProperty(Mezzo.prototype, "id", {
        get: function () {
            return this._id;
        },
        enumerable: false,
        configurable: true
    });

    Object.defineProperty(Mezzo.prototype, "type", {
        get: function () {
            return this._type;
        },
        enumerable: false,
        configurable: true
    });

    Object.defineProperty(Mezzo.prototype, "stato", {
        get: function () {
            return this._stato;
        },
        enumerable: false,
        configurable: true
    });

    Object.defineProperty(Mezzo.prototype, "utente", {
        get: function () {
            return this._utente;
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

var Utente = (function () {
    function Utente(id, nome, cognome) {
        this._id = id;
        this._nome = nome;
        this._cognome = cognome;
    }

    Object.defineProperty(Utente.prototype, "id", {
        get: function () {
            return this._id;
        },
        enumerable: false,
        configurable: true
    });

    Object.defineProperty(Utente.prototype, "nomeCompleto", {
        get: function () {
            return this._nome + " " + this._cognome;
        },
        enumerable: false,
        configurable: true
    });

    Object.defineProperty(Utente.prototype, "mezzo", {
        get: function () {
            return this._mezzo;
        },
        enumerable: false,
        configurable: true
    });

    Utente.prototype.prenotaMezzo = function (mezzo, metodoPagamento) {
        if (mezzo.stato === Stato.DISPONIBILE) {
            this._mezzo = mezzo;
            this._metodoPagamento = metodoPagamento;
            mezzo.assegnaUtente(this);
        } else {
            throw new Error("Il mezzo non e disponibile");
        }
    };

    return Utente;
}());

var Citta = (function () {
    function Citta(nome, paese) {
        this._nome = nome;
        this._paese = paese;
        this._mezzi = [];
    }

    Object.defineProperty(Citta.prototype, "nome", {
        get: function () {
            return this._nome;
        },
        enumerable: false,
        configurable: true
    });

    Object.defineProperty(Citta.prototype, "paese", {
        get: function () {
            return this._paese;
        },
        enumerable: false,
        configurable: true
    });

    Object.defineProperty(Citta.prototype, "mezzi", {
        get: function () {
            return this._mezzi;
        },
        enumerable: false,
        configurable: true
    });

    Citta.prototype.aggiungiMezzo = function (mezzo) {
        this._mezzi.push(mezzo);
    };

    Citta.prototype.getMezziDisponibili = function () {
        return this._mezzi.filter(function (mezzo) {
            return mezzo.stato === Stato.DISPONIBILE;
        });
    };

    Citta.prototype.getMezziInUso = function () {
        return this._mezzi.filter(function (mezzo) {
            return mezzo.stato === Stato.IN_USO;
        });
    };

    return Citta;
}());

var descriviMezzo = function (mezzo) {
    var _a;
    return {
        id: mezzo.id,
        type: mezzo.type,
        stato: mezzo.stato,
        utente: ((_a = mezzo.utente) === null || _a === void 0 ? void 0 : _a.nomeCompleto) || "nessuno"
    };
};

var descriviCitta = function (citta) {
    return {
        nome: citta.nome,
        paese: citta.paese,
        mezziDisponibili: citta.getMezziDisponibili().map(descriviMezzo),
        mezziInUso: citta.getMezziInUso().map(descriviMezzo)
    };
};

var roma = new Citta("Roma", "Italia");
var milano = new Citta("Milano", "Italia");

var biciRoma = new Mezzo(1, "bici elettrica");
var scooterRoma = new Mezzo(2, "scooter elettrico");
var monopattinoRoma = new Mezzo(3, "monopattino elettrico");
var biciMilano = new Mezzo(4, "bici elettrica");
var monopattinoMilano = new Mezzo(5, "monopattino elettrico");

roma.aggiungiMezzo(biciRoma);
roma.aggiungiMezzo(scooterRoma);
roma.aggiungiMezzo(monopattinoRoma);
milano.aggiungiMezzo(biciMilano);
milano.aggiungiMezzo(monopattinoMilano);

var mario = new Utente(101, "Mario", "Rossi");
var giulia = new Utente(102, "Giulia", "Bianchi");

mario.prenotaMezzo(biciRoma, "carta di credito");
giulia.prenotaMezzo(monopattinoMilano, "paypal");

var scooterMilano = new Mezzo(6, "scooter elettrico");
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
    { id: mario.id, nome: mario.nomeCompleto, mezzoPrenotato: mario.mezzo ? mario.mezzo.id : "nessuno" },
    { id: giulia.id, nome: giulia.nomeCompleto, mezzoPrenotato: giulia.mezzo ? giulia.mezzo.id : "nessuno" }
], null, 2));

console.log("Stato citta Moove:", JSON.stringify([roma, milano].map(descriviCitta), null, 2));
