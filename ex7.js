// Programa 7 - Classificação
let inicial = parseInt(prompt("Digite um número inicial:"));
let final = inicial + 1000;
let pares = [], impares = [], m3 = [], m4 = [], m5 = [];

for (let n = inicial; n <= final; n++) {
    if (n % 2 === 0) pares.push(n);
    else impares.push(n);
    if (n % 3 === 0) m3.push(n);
    if (n % 4 === 0) m4.push(n);
    if (n % 5 === 0) m5.push(n);
}

alert(`
📊 Números de ${inicial} até ${final}:
Pares (${pares.length}): ${pares.slice(0,15).join(', ')}...
Ímpares (${impares.length}): ${impares.slice(0,15).join(', ')}...
Múltiplos de 3 (${m3.length}): ${m3.slice(0,15).join(', ')}...
Múltiplos de 4 (${m4.length}): ${m4.slice(0,15).join(', ')}...
Múltiplos de 5 (${m5.length}): ${m5.slice(0,15).join(', ')}...
`);
