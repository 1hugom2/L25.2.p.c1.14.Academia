import Cl_Aspirante from "./Cl_Aspirante";

export default class Cl_Academia {
    private cntInscritosM: number = 0;
    private cntInscritosQ: number = 0;
    private acmontoPagar: number = 0;
    constructor(){}

    procesarAspirantes(aspirante: Cl_Aspirante){
        if(aspirante.CursoElegir == 1){
            this.cntInscritosM++;
        } else if(aspirante.CursoElegir == 2){
            this.cntInscritosQ++;
        }
        this.acmontoPagar += aspirante.montoPagar();
    }

    InscritosMatematica(){
        return this.cntInscritosM;
    }

    InscritosQuimica(){
        return this.cntInscritosQ;

   
    }

    montoTotal(){
        return this.acmontoPagar;
    }
}
