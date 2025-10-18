const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const promedio = (a, b, c) => (a + b + c) / 3;

let numeros = [];

function preguntarNumero(i) {
  return new Promise((resolve) => {
    rl.question(`Ingrese el numero ${i}: `, (valor) => {
      numeros.push(parseFloat(valor));
      resolve();
    });
  });
}

(async () => {
  console.log("CALCULAR PROMEDIO");
  await preguntarNumero(1);
  await preguntarNumero(2);
  await preguntarNumero(3);

  console.log(`El promedio es: ${promedio(numeros[0], numeros[1], numeros[2]).toFixed(2)}`);
  rl.close();
})();