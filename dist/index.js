import Cl_Academia from "./Cl_Academia.js";
import Cl_Aspirante from "./Cl_Aspirante.js";
let Academia = new Cl_Academia();
const Juan = new Cl_Aspirante("Juan", 1, 2);
const Carlos = new Cl_Aspirante("Carlos", 2, 1);
const Ana = new Cl_Aspirante("Ana", 1, 1);
const Raul = new Cl_Aspirante("Raul", 2, 1);
Academia.procesarAspirantes(Juan);
Academia.procesarAspirantes(Carlos);
Academia.procesarAspirantes(Ana);
Academia.procesarAspirantes(Raul);
console.log("juan debe pagar " + Juan.montoPagar() + " Bs.");
console.log("carlos debe pagar " + Carlos.montoPagar() + " Bs.");
console.log("ana debe pagar " + Ana.montoPagar() + " Bs.");
console.log("raul debe pagar " + Raul.montoPagar() + " Bs.");
console.log("Se inscribieron " + Academia.InscritosMatematica() + " en Matematica");
console.log("Se inscribieron " + Academia.InscritosQuimica() + " en Quimica");
console.log("La academia recibe un total de: " + Academia.montoTotal() + " Bs.");
let salida = document.getElementById("salida");
if (salida) {
    salida.innerHTML =
        `Juan debe pagar ${Juan.montoPagar()} Bs.<br>` +
            `Carlos debe pagar ${Carlos.montoPagar()} Bs.<br>` +
            `Ana debe pagar ${Ana.montoPagar()} Bs.<br>` +
            `Raul debe pagar ${Raul.montoPagar()} Bs.<br>` +
            `Se inscribieron ${Academia.InscritosMatematica()} estudiantes en Matematica<br>` +
            `Se inscribieron ${Academia.InscritosQuimica()} estudiantes en Quimica<br>` +
            `La academia recibe un total de: ${Academia.montoTotal()} Bs.<br>`;
    console.log(salida.innerHTML);
}
else
    console.error("No se pudo encontrar el elemento con el id 'salida'.");
