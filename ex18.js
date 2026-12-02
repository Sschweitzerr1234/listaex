// Programa 18 - Tabuada
let num = parseInt(prompt("Digite um número para a tabuada:"));
let tab = `📋 Tabuada do ${num}:\n`;

for (let i = 1; ; i++) {
    let res = num * i;
    if (res >= 1000) break;
    tab += `${num} × ${i} = ${res}\n`;
}
alert(tab);
