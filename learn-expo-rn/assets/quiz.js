/* Reusable exercise widgets. Include with <script src="../assets/quiz.js" defer></script>.

   1) Sorter: classify each card into one bucket, with instant feedback.
      <div class="exercise sorter" data-buckets="PC|Phone">
        <div class="card" data-answer="PC">
          <span class="label">Metro</span>
          <span class="why">Explanation shown after answering.</span>
        </div>
      </div>

   2) Multiple choice: options are shuffled; mark the right one with data-correct.
      <div class="mcq">
        <p class="q">Question?</p>
        <div class="options">
          <button data-correct>Right answer</button>
          <button>Wrong answer</button>
        </div>
        <p class="why">Explanation shown after answering.</p>
      </div>

   Any element with class "score" inside the same <section> shows "n / total".
   A <button class="reset"> inside the section resets its exercises. */

(function () {
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function scope(el) { return el.closest("section") || document.body; }

  function updateScore(root) {
    const items = root.querySelectorAll(".sorter .card, .mcq");
    const done = root.querySelectorAll(".sorter .card.done, .mcq.done");
    const right = root.querySelectorAll(".sorter .card.correct, .mcq.correct");
    root.querySelectorAll(".score").forEach(s => {
      s.textContent = done.length === 0
        ? `${items.length} to answer`
        : `${right.length} right of ${done.length} answered (${items.length} total)`;
    });
  }

  function initSorter(sorter) {
    const buckets = (sorter.dataset.buckets || "").split("|");
    const cards = shuffle([...sorter.querySelectorAll(".card")]);
    cards.forEach(card => {
      sorter.appendChild(card);                 // re-order (shuffle)
      const group = document.createElement("span");
      group.className = "buttons";
      buckets.forEach(b => {
        const btn = document.createElement("button");
        btn.className = "choice";
        btn.type = "button";
        btn.textContent = b;
        btn.addEventListener("click", () => {
          if (card.classList.contains("done")) return;
          const ok = b === card.dataset.answer;
          card.classList.add("done", ok ? "correct" : "incorrect");
          group.querySelectorAll("button").forEach(x => {
            x.disabled = true;
            if (x.textContent === card.dataset.answer) x.classList.add("right");
            else if (x === btn) x.classList.add("wrong");
          });
          updateScore(scope(sorter));
        });
        group.appendChild(btn);
      });
      const why = card.querySelector(".why");
      card.insertBefore(group, why);
    });
  }

  function initMcq(mcq) {
    const opts = mcq.querySelector(".options");
    const buttons = shuffle([...opts.querySelectorAll("button")]);
    const verdict = document.createElement("span");
    verdict.className = "verdict";
    buttons.forEach(btn => {
      opts.appendChild(btn);
      btn.classList.add("choice");
      btn.type = "button";
      btn.addEventListener("click", () => {
        if (mcq.classList.contains("done")) return;
        const ok = btn.hasAttribute("data-correct");
        mcq.classList.add("done", ok ? "correct" : "incorrect");
        buttons.forEach(b => {
          b.disabled = true;
          if (b.hasAttribute("data-correct")) b.classList.add("right");
          else if (b === btn) b.classList.add("wrong");
        });
        verdict.textContent = ok ? "Right. " : "Not quite. ";
        verdict.classList.add(ok ? "good" : "bad");
        const why = mcq.querySelector(".why");
        if (why) why.prepend(verdict);
        updateScore(scope(mcq));
      });
    });
  }

  function snapshot(root) { return root.innerHTML; }

  document.addEventListener("DOMContentLoaded", () => {
    // Keep pristine copies of each section so "reset" can restore them.
    const sections = new Set();
    document.querySelectorAll(".sorter, .mcq").forEach(el => sections.add(scope(el)));
    sections.forEach(sec => {
      const pristine = snapshot(sec);
      const wire = () => {
        sec.querySelectorAll(".sorter").forEach(initSorter);
        sec.querySelectorAll(".mcq").forEach(initMcq);
        sec.querySelectorAll(".reset").forEach(r => r.addEventListener("click", () => {
          sec.innerHTML = pristine;
          wire();
        }));
        updateScore(sec);
      };
      wire();
    });
  });
})();
