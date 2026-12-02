// Programa 9 - Fibonacci
let t1 = 1, t2 = 1;
let seq = `1º: ${t1}\n2º: ${t2}`;

for (let i = 3; i <= 30; i++) {
    let prox = t1 + t2;
    seq += `\n${i}º: ${prox}`;
    t1 = t2;
    t2 = prox;
}
alert(seq);
