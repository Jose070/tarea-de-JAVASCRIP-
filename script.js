// 5. Área
document.getElementById("r5").innerText = "Área: " + (10 * 5);

// 6. Celsius
document.getElementById("r6").innerText = "Fahrenheit: " + (25 * 9/5 + 32) + " °F";

// 7. Descuento
let precio = 100;
document.getElementById("r7").innerText = "Total: S/ " + (precio - (precio * 0.20));

// 8. Tabla
let htmlTabla = "";
for(let i=1; i<=10; i++) htmlTabla += `7 x ${i} = ${7*i}<br>`;
document.getElementById("r8").innerHTML = htmlTabla;

// 9. Pares
const lista = [4, 7, 10, 13, 16, 21];
let totalPares = lista.filter(x => x % 2 === 0).length;
document.getElementById("r9").innerText = "Encontrados: " + totalPares;

// 10. Rendimiento
let p = 17;
let n = p >= 18 ? "Excelente" : p >= 15 ? "Bueno" : "Regular";
document.getElementById("r10").innerText = "Nivel: " + n;