var qn = 0;
var questions, answers;

// Wczytywanie pytania z pliku XML
function getQuestions() {
  var obj = document.getElementById("question");
  obj.textContent = "(prosimy o cierpliwość)";
  ajaxCallback = nextQuestion;
  ajaxRequest("questions.xml");
}

// Wyświetlanie następnego pytania
function nextQuestion() {
  questions = ajaxreq.responseXML.getElementsByTagName("q");
  answers = ajaxreq.responseXML.getElementsByTagName("a");

  var obj = document.getElementById("question");
  if (qn < questions.length) {
    var q = questions[qn].textContent.trim();
    obj.textContent = q;
  } else {
    obj.textContent = "(brak dalszych pytań)";
  }
}

// Sprawdzanie odpowiedzi użytkownika
function checkAnswer() {
  var answerfield = document.getElementById("answer");
  var a = answers[qn].textContent.trim();
  var userAnswer = answerfield.value.trim();

  if (a.toLowerCase() === userAnswer.toLowerCase()) {
    alert("Poprawna odpowiedź");
  } else {
    alert("Błąd. Poprawna odpowiedź to: " + a);
  }

  qn++;
  answerfield.value = "";
  nextQuestion();
}

// Przypisanie zdarzeń do przycisków
window.onload = function() {
  document.getElementById("startq").onclick = getQuestions;
  document.getElementById("submit").onclick = checkAnswer;
};
