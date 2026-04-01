let segundos = 0;
let minutos = 0;
let horas = 0;
let rodando = false;
let intervalo;

const botao = document.getElementById("btnPlay");
const botaoReset = document.getElementById("btnReset");
const display = document.getElementById("tempo");


botao.addEventListener("click", () => {

    clearInterval(intervalo);

    if (botao.textContent === "play") {
        botao.textContent = "pouse";
        rodando = true;

        intervalo = setInterval(() => {
            segundos++;

            if (segundos === 60) {
                segundos = 0;
                minutos++;
            }

            if (minutos === 60) {
                minutos = 0;
                horas++;
            }

            let minFormat = String(minutos).padStart(2, '0');
            let segFormat = String(segundos).padStart(2, '0');
            let horFormat = String(horas).padStart(2, '0');

            display.textContent = `${horFormat} : ${minFormat} : ${segFormat}`;
        }, 1000);
    } else {
        botao.textContent = "play"
        rodando = false;
    }
});

botaoReset.addEventListener("click", () => {

    horas = 0;
    minutos = 0;
    segundos = 0;

    if (rodando === false) {

        horas = 0;
        minutos = 0;
        segundos = 0;

        display.textContent = `${'00'} : ${'00'} : ${'00'}`;
    }

});





