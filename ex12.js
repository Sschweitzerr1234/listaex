// Programa 12 - Conversão de tempo
let horas = parseFloat(prompt("Digite o valor em horas:"));
let min = horas * 60;
let seg = horas * 3600;
alert(`⏱️ ${horas} hora(s) = ${min.toFixed(2)} minutos = ${seg.toFixed(2)} segundos`);
