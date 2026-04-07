let clima = document.getElementById('clima');
let msg = document.getElementById('mensaje');

clima.addEventListener('change', getclima);

function getClima() {
    let opcion = clima.value;

    switch (opcion) {
        case 'C':
            msg.textContent = "El dia esta Caluroso";
            break;
        case 'L':
            msg.textContent = "El dia esta lluvioso";
            break;
        case 'N':
            msg.textContent= "El dia esta Nublado";
            break;
        case 'S':
            msg.textContent= "El dia esta Soleado";
            break;
        default:
            msg.textContent = '';
    }
}