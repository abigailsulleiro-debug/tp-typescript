// pedir número al usuario
const opcion = prompt("Ingresá un número del 1 al 7:");

// elegimos una opción como string usando switch
switch (opcion) {
    case "1":
        console.log("El día 1 es: Lunes");
        break;
    case "2":
        console.log("El día 2 es: Martes");
        break;
    case "3":
        console.log("El día 3 es: Miércoles");
        break;
    case "4":
        console.log("El día 4 es: Jueves");
        break;
    case "5":
        console.log("El día 5 es: Viernes");
        break;
    case "6":
        console.log("El día 6 es: Sábado");
        break;
    case "7":
        console.log("El día 7 es: Domingo");
        break;
    default:
        console.log("Día inválido");
        break;
}