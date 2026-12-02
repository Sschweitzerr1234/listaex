// Programa 16 - P.A.
let primeiro = parseFloat(prompt("Primeiro termo da P.A.:"));
let razao = parseFloat(prompt("Razão da P.A.:"));
let pa = "";

for (let i = 1; i <= 30; i++) {
    let termo = primeiro + (i - 1) * razao;
    pa += `${i}º: ${termo.toFixed(2)}\n`;
}
alert(pa);
