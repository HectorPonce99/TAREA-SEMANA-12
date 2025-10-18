const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const areaTriangulo = (base, altura) => (base * altura) / 2;

rl.question("Ingrese la base del triangulo: ", (b) => {
  rl.question("Ingrese la altura del triangulo: ", (h) => {
    const base = parseFloat(b);
    const altura = parseFloat(h);

    console.log(`El area del triangulo es: ${areaTriangulo(base, altura)}`);
    rl.close();
  });
});