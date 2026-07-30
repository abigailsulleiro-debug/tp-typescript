onst opcion1:number = Number(prompt("Ingresá un primer número"));
const opcion2:number = Number(prompt("Ingresá un segundo número"));
const operacion:string|null= prompt("Ingresá una opcion");
// elegimos una opción como string usando switch
switch (operacion) {
    case "1":
    let resultado=opcion1+opcion2
        console.log("Resultado:"+resultado);
        break;
    case "2":
    let resultado2=opcion1-opcion2
        console.log("Resultado:"+resultado2);
        break;
    case "3":
    let resultado3=opcion1*opcion2
        console.log("Resultado:"+resultado3);
        break;
    case "4":
    if(opcion2===0){
    console.log("No se puede dividir por cero");
    break;
    }
    let resultado4=opcion1/opcion2
        console.log("Resultado:"+resultado4);
        break;
}