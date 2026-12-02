// Programa 19 - Pares e ímpares +100
let inicial = parseInt(prompt("Número inicial:"));
let final = inicial + 100;
let pares = [], impares = [];

for (let n = inicial; n <= final; n++) {
    if (n % 2 === 0) pares.push(n);
    else impares.push(n);
}
alert(`Pares:\n${pares.join(', ')}\n\nÍmpares:\n${impares.join(', ')}`);
