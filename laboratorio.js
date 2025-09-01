

const readline = require('readline');

// Crear interfaz para lectura
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Función para preguntar al usuario
function preguntar(pregunta) {
  return new Promise((resolve) => {
    rl.question(pregunta, (respuesta) => {
      resolve(respuesta);
    });
  });
}

// Ejercicio 1: Conversión de metros a centímetros
async function ejercicio1() {
  console.log("\n=== Ejercicio 1: Conversión de metros a centímetros ===");
  const metros = parseFloat(await preguntar("Ingrese una cantidad en metros: "));
  const centimetros = metros * 100;
  console.log(`${metros} metros equivalen a ${centimetros} centímetros.`);
}

// Ejercicio 2: Cálculo de promedio de 3 notas
async function ejercicio2() {
  console.log("\n=== Ejercicio 2: Cálculo de promedio de 3 notas ===");
  const nota1 = parseFloat(await preguntar("Ingrese la primera nota: "));
  const nota2 = parseFloat(await preguntar("Ingrese la segunda nota: "));
  const nota3 = parseFloat(await preguntar("Ingrese la tercera nota: "));
  const promedio = (nota1 + nota2 + nota3) / 3;
  console.log(`Notas ingresadas: ${nota1}, ${nota2}, ${nota3}`);
  console.log(`Promedio calculado: ${promedio.toFixed(2)}`);
}

// Ejercicio 3: Aplicación de descuento del 15%
async function ejercicio3() {
  console.log("\n=== Ejercicio 3: Aplicación de descuento del 15% ===");
  const precio = parseFloat(await preguntar("Ingrese el precio del producto: "));
  const descuento = precio * 0.15;
  const precioFinal = precio - descuento;
  console.log(`Precio del producto: $${precio.toFixed(2)}`);
  console.log(`Descuento aplicado (15%): $${descuento.toFixed(2)}`);
  console.log(`Precio final a pagar: $${precioFinal.toFixed(2)}`);
}

// Ejercicio 4: Cálculo del perímetro de un rectángulo
async function ejercicio4() {
  console.log("\n=== Ejercicio 4: Cálculo del perímetro de un rectángulo ===");
  const ancho = parseFloat(await preguntar("Ingrese el ancho del rectángulo: "));
  const alto = parseFloat(await preguntar("Ingrese el alto del rectángulo: "));
  const perimetro = 2 * (ancho + alto);
  console.log(`Perímetro del rectángulo: ${perimetro}`);
}

// Ejercicio 5: Cálculo de IVA (13%) y precio total
async function ejercicio5() {
  console.log("\n=== Ejercicio 5: Cálculo de IVA (13%) y precio total ===");
  const precio = parseFloat(await preguntar("Ingrese el precio del producto: "));
  const iva = precio * 0.13;
  const precioTotal = precio + iva;
  console.log(`Precio del producto: $${precio.toFixed(2)}`);
  console.log(`IVA (13%): $${iva.toFixed(2)}`);
  console.log(`Precio total: $${precioTotal.toFixed(2)}`);
}

// Función principal para ejecutar todos los ejercicios
async function main() {
  console.log("Bienvenido a los ejercicios de lógica con JavaScript");
  
  await ejercicio1();
  await ejercicio2();
  await ejercicio3();
  await ejercicio4();
  await ejercicio5();
  
  rl.close();
}

// Ejecutar el programa principal
main().catch(console.error);