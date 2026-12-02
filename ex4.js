// Programa 4 - Calculadora Básica
let v1 = parseFloat(prompt("Digite o primeiro valor:"));
let op = prompt("Digite o operador (+, -, *, /):");
let v2 = parseFloat(prompt("Digite o segundo valor:"));
let res;

if (op === '+') res = v1 + v2;
else if (op === '-') res = v1 - v2;
else if (op === '*') res = v1 * v2;
else if (op === '/') {
    if (v2 === 0) res = "Erro: divisão por zero!";
    else res = v1 / v2;
} else res = "Operador inválido!";

alert(`${v1} ${op} ${v2} = ${res}`);
