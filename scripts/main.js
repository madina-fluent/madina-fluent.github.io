/* ---------- app initialization ---------- */
function initQuizletButton() {
  var qb = document.getElementById("quizletBtn");
  if (!qb) return;

  if (QUIZLET_URL) {
    qb.href = QUIZLET_URL;
  } else {
    qb.onclick = function (e) {
      e.preventDefault();
      alert("Ссылка на карточки скоро появится!");
    };
  }
}

initNav();
initPhrases();
initFinalTest();
initQuizletButton();
