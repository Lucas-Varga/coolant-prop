const LIMITS = {
    MIN_LITERS: 0.1,
    MAX_LITERS: 10000,
    MIN_PROPORCAO: 0.1,
    MAX_PROPORCAO: 100
};

const litersInput = document.querySelector("#liters-input");
const dataFromCar = document.querySelector("#data-from-car");
const divGeral = document.querySelector("#div-geral")
const tiposAditivos = document.querySelector("#aditivos-tipos");
const proporcaoInput = document.querySelector("#proporcao-input");

function normalizeInput(value) {
    return String(value)
        .trim()
        .replace(/,/g, '.')
        .replace(/%/g, '');
};

function scrollToDown() {
    const resultadoFinal = document.querySelector("#resultado-final");
    
    if (resultadoFinal) {
        requestAnimationFrame(() => {
            resultadoFinal.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    }
};

const generateResult = (text) => {
    divGeral.innerHTML = "";

    const aplication = document.createElement("div");
    aplication.classList.add("aplication");

    const aplicationInfo = document.createElement("h1");
    aplicationInfo.innerText = "Voce deve usar:";
    aplication.appendChild(aplicationInfo);

    const litersAplication = document.createElement("h2");
    litersAplication.id = "resultado-final";
    litersAplication.innerText = text;
    aplication.appendChild(litersAplication);
    

    divGeral.appendChild(aplication);

    scrollToDown();

    litersInput.value = "";
    proporcaoInput.value = "";
    litersInput.focus();

};

dataFromCar.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputValue = normalizeInput(litersInput.value);
    const proporcaoValue = normalizeInput(proporcaoInput.value);

    if (inputValue === "" || isNaN(inputValue)) {
        generateResult("Digite um número válido para litros!");
        return;
    }

    if (proporcaoValue === "" || isNaN(proporcaoValue)) {
        generateResult("Digite um número válido para proporção!");
        return;
    }

    const numero = parseFloat(inputValue);
    const proporcaoAditivo = parseFloat(proporcaoValue) / 100;
    const valueAditivo = parseInt(tiposAditivos.value) / 100;

    if (numero <= LIMITS.MIN_LITERS || numero > LIMITS.MAX_LITERS) {
        generateResult(`Digite um valor entre ${LIMITS.MIN_LITERS} e ${LIMITS.MAX_LITERS} litros!`);
        return;
    }

    if (proporcaoAditivo < (LIMITS.MIN_PROPORCAO / 100) || proporcaoAditivo > 1) {
        generateResult(`Digite uma proporção entre ${LIMITS.MIN_PROPORCAO}% e ${LIMITS.MAX_PROPORCAO}%!`);
        return;
    }

    if (valueAditivo === 0) {
        generateResult("Erro: tipo de aditivo inválido!");
        return;
    }

    const resultado = ((numero * proporcaoAditivo) / valueAditivo).toFixed(2);

    if (!isFinite(resultado) || isNaN(resultado)) {
        generateResult("Erro no cálculo. Verifique os valores!");
        return;
    }

    generateResult(`${resultado} Litros`);
});