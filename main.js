function sayhi(name, age) {
    alert("Hello, " + name + "! you are " + age + " years old.");
}
sayhi("Oscar", 25);

function calcularDescuento (precio) {
    return precio - (precio * 0.20);
}
console.log(calcularDescuento(100));


let productsPrice = [ 100, 200, 300, 400, 500];
let priceWhitIva = productsPrice.map(price => price * 1.21);
console.log(priceWhitIva);

function calculeMayor(num1, num2, num3) {
    if (num1 > num2 && num1 > num3) {
        return num1;
    } else if (num2 > num1 && num2 > num3) {
        return num2;
    } else {
        return (num3);
    }}

function triplicar ( ) {
    let num = prompt("Ingrese un número:");
    return num * 3;
}
console.log(triplicar());

function crearSesion () {
    let usuario = "Invitado";
    return function (nombre) {
        usuario = nombre;
        console.log("Bienvenido, " + usuario + "!");
    }
}
const iniciarSesion = crearSesion();
iniciarSesion("Oscar");

function procesarNumero (num, callback) {
    console.log("Procesando el número: " + num);
    const resultado = callback(num);
    console.log("Resultado: " + resultado);
}
function doble (num) {
    return num * 2;
}
function cuadrado (num) {
    return num * num;
} 
procesarNumero(5, doble);
procesarNumero(5, cuadrado);
