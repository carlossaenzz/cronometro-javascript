const btnIniciar = document.getElementById('boton-iniciar')
const btnPausar = document.getElementById('boton-pausar')
const btnReiniciar = document.getElementById('boton-reiniciar')

btnPausar.addEventListener('click', stop);
btnReiniciar.addEventListener('click', reset);


let [milisegundos, segundos, minutos, horas] = [0, 0, 0];

let intervaloDeTiempo;
let estadoCronometro = 'pausado';

function actulizarCronometro() {
    milisegundos++;

    if (milisegundos / 60 === 1) {
        milisegundos = 0;
        segundos++;

        if (segundos / 60 === 1) {
            segundos = 0;
            minutos++;

            if (minutos / 60 === 1) {
                minutos = 0;
                horas++;
            }
        }
    }
    // 
    const milisegundosConFormato = asignarFormato(milisegundos);
    const segundosConFormato = asignarFormato(segundos);
    const minutosConFormato = asignarFormato(minutos);
    const horasConFormato = asignarFormato(horas);

    const cronometro = document.getElementById('cronometro');
    cronometro.innerText = `${horasConFormato}:${minutosConFormato}:${segundosConFormato}:${milisegundosConFormato}`;
}

function asignarFormato(unidadDeTiempo) {
    return unidadDeTiempo < 10 ? '0' + unidadDeTiempo : unidadDeTiempo;
}

btnIniciar.addEventListener('click', function () {
    intervaloDeTiempo = window.setInterval(actulizarCronometro, 1000);
    document.getElementById('boton-iniciar').innerHTML = `<i class="bi bi-play-fill" id="boton-iniciar"></i>`;
    btnIniciar.classList.add('inicia');
    btnIniciar.classList.remove('pausa');
    estadoCronometro = 'andando'


});
btnPausar.addEventListener('click', function () {
    window.clearInterval(intervaloDeTiempo);
    document.getElementById('boton-pausa').innerHTML = `<i class="bi bi-pause-fill" id="boton-pausar"></i>`;
    btnIniciar.classList.add('inicia-');
    btnIniciar.classList.remove('pausa-');
    estadoCronometro = 'pausado';
});

btnReiniciar.addEventListener('click', function () {
    window.clearInterval(intervaloDeTiempo);

    // reiniciar
    milisegundos = 0;
    segundos = 0;
    minutos = 0;
    horas = 0;
    document.getElementById('container-button').innerHTML = '00:00:00:00';

    // botones
    document.getElementById('boton-iniciar').innerHTML = `<i class="bi bi-arrow-clockwise" id="boton-reiniciar"></i>`;
    btnIniciar.classList.add('inicia-');
    btnIniciar.classList.remove('pausa-');
    // estado
    estadoCronometro = 'reinicio';
});
