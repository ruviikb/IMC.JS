const formulario = document.getElementById("form-imc");
const resultado = document.getElementById("resultado");

function calcularIMC(altura, peso) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) {
    return "Abaixo do peso";
  }

  if (imc < 25) {
    return "Peso normal";
  }

  if (imc < 30) {
    return "Sobrepeso";
  }

  if (imc < 35) {
    return "Obesidade grau 1";
  }

  if (imc < 40) {
    return "Obesidade grau 2";
  }

  return "Obesidade grau 3";
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const altura = parseFloat(document.getElementById("altura").value);
  const peso = parseFloat(document.getElementById("peso").value);

  if (Number.isNaN(altura) || Number.isNaN(peso) || altura <= 0 || peso <= 0) {
    resultado.className = "resultado erro";
    resultado.textContent = "Digite uma altura e um peso validos para calcular o IMC.";
    return;
  }

  const imc = calcularIMC(altura, peso);
  const classificacao = classificarIMC(imc);

  resultado.className = "resultado";
  resultado.innerHTML = `
    <strong>Seu IMC e ${imc.toFixed(2)}</strong>
    Classificacao: ${classificacao}
  `;
});
