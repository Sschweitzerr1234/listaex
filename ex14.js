// Programa 14 - Conversão de moeda
let cotacao = parseFloat(prompt("Cotação do dólar: R$"));
let usd = parseFloat(prompt("Quantidade de dólares: US$"));
let brl = usd * cotacao;
alert(`💵 US$ ${usd.toFixed(2)} = R$ ${brl.toFixed(2)}`);
