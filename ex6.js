// Programa 6 - Bônus
let salario = parseFloat(prompt("Digite o salário do funcionário: R$"));
let tempo = parseFloat(prompt("Tempo de serviço (em anos):"));
let bonus, perc;

if (tempo >= 6) {
    bonus = salario * 0.20;
    perc = "20%";
} else {
    bonus = salario * 0.10;
    perc = "10%";
}

alert(`
📋 Salário: R$ ${salario.toFixed(2)}
Tempo de serviço: ${tempo} anos
Bônus concedido: ${perc} — R$ ${bonus.toFixed(2)}
Salário com bônus: R$ ${(salario + bonus).toFixed(2)}
`);
