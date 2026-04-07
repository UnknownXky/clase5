let mesSelected = document.getElementById('cbomes');
let msg = document.getElementById('mensaje');

mesSelected = addEventListener('change', cantidadDias);

function cantidadDias() {
    let mesValue = mesSelected.value;
    //console.log(mesValue)

    if ( mesValue == 'enero') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'febrero') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'marzo') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'abril') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'mayo') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'junio') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'julio') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'agosto') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'septiembre') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'octubre') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'noviembre') {
        msg.textContent = "El mes tiene 31 dias";
    }else if (mesValue == 'diciembre') {
        msg.textContent = "El mes tiene 31 dias";
    }
}