export default class Cl_Aspirante {
    private nombre: string;
    private condicion: number;
    private cursoElegir: number;
   
    constructor(nombre: string, condicion: number, cursoElegir: number) {
        this.nombre = nombre;
        this.condicion = condicion;
        this.cursoElegir = cursoElegir;
    }

    public set Nombre(nombre: string){
        this.nombre = nombre;
    }
    public get Nombre(): string{
        return this.nombre;
    }
    public set Condicion(condicion: number){
        this.condicion = condicion;
    }
    public get Condicion(): number{
        return this.condicion;
    }
    public set CursoElegir(cursoElegir: number){
        this.cursoElegir = cursoElegir;
    }
    public get CursoElegir(): number{
        return this.cursoElegir;
    }
   
    procesarMontoPagar(){
        let precio = 0;
        if(this.cursoElegir ==1){
             precio = 10;
        } else if(this.cursoElegir ==2){
             precio = 15;
        }
        if(this.condicion == 2){
             precio = precio * 0.5; // 50% de descuento
        } 
        return precio;

    }
   
    montoPagar() {
        return this.procesarMontoPagar()
    }
}