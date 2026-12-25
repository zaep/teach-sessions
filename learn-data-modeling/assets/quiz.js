/*
  Reusable quiz component.

  Markup:
  <div class="quiz" data-correct="2">           <!-- 0-based index of the right option -->
    <p class="q">Question text</p>
    <ol class="options"><li>…</li><li>…</li>…</ol>
    <div class="why">Explanation shown after any answer.</div>
  </div>

  Include once per page:  <link rel="stylesheet" href="../assets/quiz.css">
                          <script src="../assets/quiz.js" defer></script>
  A score line is written into the id="quiz-score" element of the same <main>.
  Several lessons can live on one page (see build_artifact.py): each <main> is scored separately.
*/
(function () {
  function init() { document.querySelectorAll("main").forEach(initPage); }

  function initPage(page) {
    const quizzes = Array.from(page.querySelectorAll(".quiz"));
    if (!quizzes.length) return;
    let answered = 0, right = 0;
    const scoreEl = page.querySelector("[id=quiz-score]");

    function updateScore() {
      if (!scoreEl) return;
      scoreEl.textContent = answered === quizzes.length
        ? `You got ${right} of ${quizzes.length} on the first try.` +
          (right === quizzes.length ? " Solid." : " Re-read the explanations for the ones you missed, then try the lesson again in a day or two.")
        : `${answered} of ${quizzes.length} answered.`;
    }

    quizzes.forEach((quiz, qi) => {
      const correct = Number(quiz.dataset.correct);
      const items = Array.from(quiz.querySelectorAll(".options > li"));
      const why = quiz.querySelector(".why");
      let firstTry = true, done = false;

      items.forEach((li, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.innerHTML = li.innerHTML;
        li.innerHTML = "";
        li.appendChild(btn);
        btn.addEventListener("click", () => {
          if (done) return;
          if (i === correct) {
            li.classList.add("right");
            done = true;
            answered++;
            if (firstTry) right++;
            if (why) why.classList.add("shown");
            items.forEach(x => x.querySelector("button").disabled = true);
            updateScore();
          } else {
            li.classList.add("wrong");
            btn.disabled = true;
            firstTry = false;
          }
        });
      });
    });
    updateScore();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
