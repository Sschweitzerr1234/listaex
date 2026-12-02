// Programa 8 - Agrupamento
let limite;
do {
    limite = parseInt(prompt("Digite um número maior que zero:"));
} while (limite <= 0);

let opcao = prompt(`
Escolha:
1 — Pares
2 — Ímpares
3 — Múltiplos de 5
Digite 1, 2 ou 3:`);

let res = [];
for (let n = 0; n <= limite; n++) {
    if (opcao === '1' && n % 2 === 0) res.push(n);
    else if (opcao === '2' && n % 2 !== 0) res.push(n);
    else if (opcao === '3' && n % 5 === 0) res.push(n);
}

if (res.length > 0) alert(`✅ Resultado: ${res.join(', ')}`);
else alert("⚠️ Para aquele grupo de números não foi possível apresentar os valores.");
