let total: number = 0;
let cantidad: number = 0;

while (true) {
  let input: string | null = prompt("Ingresá el precio del producto (0 para terminar):");
  
  if (input === null) continue;
  
  let precio: number = Number(input);

  if (isNaN(precio) || precio < 0) {
    continue; // Ignora valores no numericos o falsos
  }

  if (precio === 0) {
    break; // Sale de la repeticion si si es 0
  }
console.log("Producto: $" + precio);total += precio;console.log("Total: $" + total);
}