// Programa 5 - Opções de Pagamento

function imprimirOpcoes() {
    let menu = `
===== OPÇÕES DE PAGAMENTO =====
a) À vista — 10% de desconto
b) Em 2 vezes — preço da etiqueta
c) De 3 a 10 vezes — 3% de juros ao mês (acima de R$100,00)
Escolha sua opção (a/b/c):`;
    return prompt(menu).toLowerCase();
}

function opcaoAVista(total) {
    let desconto = total * 0.10;
    let final = total - desconto;
    alert(`
💵 Pagamento à vista
Valor original: R$ ${total.toFixed(2)}
Desconto (10%): R$ ${desconto.toFixed(2)}
Valor a pagar: R$ ${final.toFixed(2)}
`);
}

function opcaoDuasVezes(total) {
    let parcela = total / 2;
    alert(`
💳 Pagamento em 2 vezes
Valor total: R$ ${total.toFixed(2)}
Cada parcela: R$ ${parcela.toFixed(2)} — sem juros
`);
}

function opcaoParcelado(total) {
    if (total <= 100) {
        alert("❌ Esta opção só está disponível para compras acima de R$ 100,00.");
        return;
    }
    let vezes = parseInt(prompt("Número de parcelas (3 a 10):"));
    if (vezes >= 3 && vezes <= 10) {
        let final = total * (1 + 0.03 * vezes);
        let parcela = final / vezes;
        alert(`
🏦 Pagamento em ${vezes} vezes (3% ao mês)
Valor original: R$ ${total.toFixed(2)}
Total com juros: R$ ${final.toFixed(2)}
Cada parcela: R$ ${parcela.toFixed(2)}
`);
    } else {
        alert("Número inválido! Escolha entre 3 e 10.");
    }
}

// Programa principal
let valorTotal = parseFloat(prompt("Digite o valor total da compra: R$"));
let escolha = imprimirOpcoes();

if (escolha === 'a') opcaoAVista(valorTotal);
else if (escolha === 'b') opcaoDuasVezes(valorTotal);
else if (escolha === 'c') opcaoParcelado(valorTotal);
else alert("Opção inválida!");
