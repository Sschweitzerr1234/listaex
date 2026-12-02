// Programa 3 - Operações Matemáticas
let n1 = parseFloat(prompt("Digite o primeiro número:"));
let n2 = parseFloat(prompt("Digite o segundo número:"));

let soma = n1 + n2;
let itemB = n1 * (n2 ** 2);
let itemC = n1 ** 2;
let itemD = Math.sqrt(n1**2 + n2**2);
let itemE = Math.sin(n1 - n2);

let resultado = `
📊 Resultados:
a) Soma: ${soma}
b) Produto do 1º pelo quadrado do 2º: ${itemB}
c) Quadrado do primeiro número: ${itemC}
d) Raiz quadrada da soma dos quadrados: ${itemD.toFixed(4)}
e) Seno da diferença (n1 - n2): ${itemE.toFixed(4)}
`;
alert(resultado);
