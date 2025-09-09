export default class Cl_Aspirante {
    constructor(nombre, condicion, cursoElegir) {
        this.nombre = nombre;
        this.condicion = condicion;
        this.cursoElegir = cursoElegir;
    }
    set Nombre(nombre) {
        this.nombre = nombre;
    }
    get Nombre() {
        return this.nombre;
    }
    set Condicion(condicion) {
        this.condicion = condicion;
    }
    get Condicion() {
        return this.condicion;
    }
    set CursoElegir(cursoElegir) {
        this.cursoElegir = cursoElegir;
    }
    get CursoElegir() {
        return this.cursoElegir;
    }
    procesarMontoPagar() {
        let precio = 0;
        if (this.cursoElegir == 1) {
            precio = 10;
        }
        else if (this.cursoElegir == 2) {
            precio = 15;
        }
        if (this.condicion == 2) {
            precio = precio * 0.5; // 50% de descuento
        }
        return precio;
    }
    montoPagar() {
        return this.procesarMontoPagar();
    }
}
