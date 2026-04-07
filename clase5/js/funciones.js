let casilla_edad = document.getElementById('txteda');
let msg = document.getElementById('mensaje');

casilla_edad.addEventListener('blur', evaluarEdad);

function evaluarEdad() {
    let valor = casilla_edad.value;
    valor = parseInt(valor);
    if (valor >= 18){
        msg.textContent = 'Usted es mayor de Edad';
    }else{
        msg.textContent = 'Usted es menor de Edad';
    }
}