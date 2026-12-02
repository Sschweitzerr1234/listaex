// Programa 17 - Equação quadrática
let a = parseFloat(prompt("Valor de a:"));

if (a === 0) {
    alert("❌ Se a = 0, não é equação do 2º grau. Programa encerrado.");
} else {
    let b = parseFloat(prompt("Valor de b:"));
    let c = parseFloat(prompt("Valor de c:"));
    let delta = b*b - 4*a*c;

    if (delta < 0) {
        alert("❌ Delta negativo — sem raízes reais.");
    } else if (delta === 0) {
        let x = -b / (2*a);
        alert(`⚠️ Uma raiz real apenas: x = ${x.toFixed(4)}`);
    } else {
        let x1 = (-b + Math.sqrt(delta)) / (2*a);
        let x2 = (-b - Math.sqrt(delta)) / (2*a);
        alert(`✅ Duas raízes:\nx₁ = ${x1.toFixed(4)}\nx₂ = ${x2.toFixed(4)}`);
    }
}
