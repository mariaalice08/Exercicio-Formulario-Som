function desabilitarOptions(nomeQuestao){
    let options = document.getElementsByName(nomeQuestao);
    options.forEach((option) => {
        if (!option.checked) {
            option.disabled = true;
        }
    });
}
function playSound(){
    let clicksound = document.getElementById("selecionarSom");
    clicksound.play();
}
function submitQuiz(){
    let respostasCorretas = {
        q1: "C",
        q2: "B",
        q3: "A",
        q4: "A",
        q5: "E",
        q6: "B",
        q7: "C",
        q8: "A",
        q9: "C",
        q10: "B",
    };
    const form =  document.getElementById("quiz-form");
    let score = 0;

    for (key in respostasCorretas) {
        let respostasUsuario = form.elements[key].value;
        if (respostasUsuario === respostasCorretas[key]){
            score++;
        }
    }
    const resultado = document.getElementById("resultado");
  resultado.innerHTML = `Você acertou ${score} de 10 perguntas`;

  if (score === 0) {
    document.getElementById("perdeuSom").play();
  } else if (score >= 1 && score <= 3) {
    document.getElementById("acerto0a3").play();
  } else if (score >= 4 && score <= 5) {
    document.getElementById("acerto3a5").play();
  } else if (score >= 6 && score <= 9) {
    document.getElementById("acerto5a9").play();
  } else if (score === 10) {
    document.getElementById("venceuSom").play();
  }
  document.getElementById("resetButton").disabled = false;
  document.getElementById("submitQuizid").disabled = true;
}
function resetQuiz() {
  const form = document.getElementById("quiz-form");
  form.reset();

  let options = document.querySelectorAll('input[type="radio"]');
  options.forEach((option) => {
    option.disabled = false;
  });

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = " ";

  document.getElementById("submitQuizid").disabled = false;
  document.getElementById("resetButton").disabled = true;
}
