//Generar los primeros n términos de la serie de Fibonacci, donde cada término se obtiene
function fibonacci() {
    let n = parseInt(prompt("Ingrese la cantidad de términos de la serie de Fibonacci que desea generar:"));
    let a = 0, b = 1, c;

    console.log(a);
    console.log(b);

    for (let i = 2; i < n; i++) {
        c = a + b;
        console.log(c);
        a = b;
        b = c;
    }
}

fibonacci();