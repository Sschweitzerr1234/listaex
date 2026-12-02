// Programa 13 - Soma
let somaPar = 0, somaImpar = 0;
for (let i = 1; i <= 20; i++) {
    let num = parseInt(prompt(`Digite o ${i}º número:`));
    if (num % 2 === 0) somaPar += num;
    else somaImpar += num;
}
alert(`📊 Soma pares: ${somaPar}\n📊 Soma ímpares: ${somaImpar}`);
