// Programa 2 - Vogais e Consoantes
let frase = prompt("Digite uma frase:");
let vogais = "aeiouAEIOU";
let soVogais = "";
let soConsoantes = "";

for (let i = 0; i < frase.length; i++) {
    let letra = frase[i];
    if (letra.match(/[a-zA-Z]/)) {
        if (vogais.includes(letra)) {
            soVogais += letra;
        } else {
            soConsoantes += letra;
        }
    }
}

alert(`Vogais: ${soVogais}\nConsoantes: ${soConsoantes}`);
