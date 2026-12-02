// Programa 15 - P.G.
let primeiro = parseFloat(prompt("Primeiro termo da P.G.:"));
let razao = parseFloat(prompt("Razão da P.G.:"));
let pg = "";

for (let i = 1; i <= 30; i++) {
    let termo = primeiro * (razao ** (i - 1));
    pg += `${i}º: ${termo.toFixed(4)}\n`;
}
alert(pg);
