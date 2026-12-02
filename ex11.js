// Programa 11 - Contagem no intervalo
let cont = 0;
for (let i = 1; i <= 50; i++) {
    let num = parseFloat(prompt(`Digite o ${i}º número:`));
    if (num >= 30 && num <= 90) cont++;
}
alert(`✅ Quantidade entre 30 e 90: ${cont}`);
