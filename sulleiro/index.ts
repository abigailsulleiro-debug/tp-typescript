let nombre:string="Abigail";
function saludar(nombre: string): string {
    return `Hola${nombre}`;
}
console.log(saludar(nombre));
interface Alumno {
  nombre: string;
  nota: number;
  edad:number;
}
const nuevoAlumno: Alumno = {
  nombre: "Abigail Sulleiro",
  nota: 9,
  edad:17,
};
nuevoAlumno.edad = 17; 
