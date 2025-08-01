// capturo los botones de la interfaz para poder controlarlos con JavaScript
const btnIniciar = document.getElementById('boton-iniciar');
const btnPausar = document.getElementById('boton-pausar');
const btnReiniciar = document.getElementById('boton-reiniciar');

// variables para almacenar el tiempo 
let [milisegundos, segundos, minutos, horas] = [0, 0, 0, 0];

// control de intervalo y estado del cronómtro
let intervaloDeTiempo;
let estadoCronometro = 'pausado';

// función que actualiza el tiempo cada 10 milisegundos
function actulizarCronometro() {
    milisegundos++;

    // cuando los milisegundos llegan a 100, se convierten en un segundo
    if (milisegundos >= 100) {  // 10 x 10ms = 1s
        milisegundos = 0;
        segundos++;

        // cuando los segundos llegan a 100, se convierten en un minuto
        if (segundos >= 100) {
            segundos = 0;
            minutos++;

            // cuando los minutos llegan a 100, se convierten en una hora
            if (minutos >= 100) {
                minutos = 0;
                horas++;
            }
        }
    }

    // formato de unidades de tempo para que siempre tengan 2 dígitos
    const milisegundosConFormato = asignarFormato(milisegundos);
    const segundosConFormato = asignarFormato(segundos);
    const minutosConFormato = asignarFormato(minutos);
    const horasConFormato = asignarFormato(horas);

    // muestrar el cronómetro en pantalla
    const cronometro = document.getElementById('cronometro');
    cronometro.innerText = `${horasConFormato}:${minutosConFormato}:${segundosConFormato}:${milisegundosConFormato}`;
};

// función que agrega un 0 delante si la unidad es menor a 10
function asignarFormato(unidadDeTiempo) {
    return unidadDeTiempo < 10 ? '0' + unidadDeTiempo : unidadDeTiempo;
};

// boton Iniciar
btnIniciar.addEventListener('click', function () {
    intervaloDeTiempo = setInterval(actulizarCronometro, 10); // llamar a la función cada 10 ms
    document.getElementById('boton-iniciar').innerHTML = `<i class="bi bi-play-fill" </i>`;
    estadoCronometro = 'andando'

});

// botón Pausar
btnPausar.addEventListener('click', function () {
    window.clearInterval(intervaloDeTiempo);  // pausar el cronometro
    document.getElementById('boton-pausar').innerHTML = `<i class="bi bi-pause-fill" </i>`;
    estadoCronometro = 'pausado';
});

// botón Reiniciar
btnReiniciar.addEventListener('click', function () {
    window.clearInterval(intervaloDeTiempo);  // pausa el cronómetro si está andando

    // reiniciar todas las unidades de tiempo
    milisegundos = 0;
    segundos = 0;
    minutos = 0;
    horas = 0;

    // actualizar cronometro en pantalla
    document.getElementById('cronometro').innerHTML = '00:00:00:00';

    estadoCronometro = 'reiniciado';
});
