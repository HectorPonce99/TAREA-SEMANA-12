const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const cuadrado = (num) => num * num;

rl.question("Ingrese un numero: ", (valor) => {
  const numero = parseFloat(valor);
  console.log(`El cuadrado de ${numero} es: ${cuadrado(numero)}`);
  rl.close();
});