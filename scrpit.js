// Programa 1 - Verificar aprovação em LAEC
alert("=== Verificação de Aprovação em LAEC ===");

let c1 = prompt("Conceito do 1º trimestre (A/B/C/D):").toUpperCase();
let f1 = parseFloat(prompt("Frequência do 1º trimestre (0-100%):"));
let c2 = prompt("Conceito do 2º trimestre (A/B/C/D):").toUpperCase();
let f2 = parseFloat(prompt("Frequência do 2º trimestre (0-100%):"));
let c3 = prompt("Conceito do 3º trimestre (A/B/C/D):").toUpperCase();
let f3 = parseFloat(prompt("Frequência do 3º trimestre (0-100%):"));

let mediaFreq = (f1 + f2 + f3) / 3;
let aprovConceito = (c1 === 'A' || c1 === 'B' || c1 === 'C') &&
                   (c2 === 'A' || c2 === 'B' || c2 === 'C') &&
                   (c3 === 'A' || c3 === 'B' || c3 === 'C');

if (aprovConceito && mediaFreq >= 75) {
    alert(`✅ APROVADO! Média de frequência: ${mediaFreq.toFixed(1)}%`);
} else {
    let msg = `❌ REPROVADO! Média de frequência: ${mediaFreq.toFixed(1)}%\n`;
    if (!aprovConceito) msg += "Motivo: Conceito insuficiente em pelo menos um trimestre.\n";
    if (mediaFreq < 75) msg += "Motivo: Frequência abaixo de 75%.";
    alert(msg);
}
