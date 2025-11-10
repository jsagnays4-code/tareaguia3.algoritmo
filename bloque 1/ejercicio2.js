//Mostrar todos los números que dividen exactamente al número ingresado.
function mostrarDivisores() {
    let n= parseInt(prompt("Ingrese un número para encontrar sus divisores:"));
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            console.log(i);
        }
    }
}
mostrarDivisores();