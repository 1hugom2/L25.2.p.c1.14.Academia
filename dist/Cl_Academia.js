export default class Cl_Academia {
    constructor() {
        this.cntInscritosM = 0;
        this.cntInscritosQ = 0;
        this.acmontoPagar = 0;
    }
    procesarAspirantes(aspirante) {
        if (aspirante.CursoElegir == 1) {
            this.cntInscritosM++;
        }
        else if (aspirante.CursoElegir == 2) {
            this.cntInscritosQ++;
        }
        this.acmontoPagar += aspirante.montoPagar();
    }
    InscritosMatematica() {
        return this.cntInscritosM;
    }
    InscritosQuimica() {
        return this.cntInscritosQ;
    }
    montoTotal() {
        return this.acmontoPagar;
    }
}
