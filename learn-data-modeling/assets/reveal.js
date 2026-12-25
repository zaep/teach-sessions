/*
  Reusable "write, then compare" component for free-recall practice.

  Markup:
  <div class="reveal">
    <p class="prompt">Question or task.</p>
    <div class="model">Model answer, shown only after the learner has written something.</div>
  </div>

  Include once per page:  <link rel="stylesheet" href="../assets/reveal.css">
                          <script src="../assets/reveal.js" defer></script>
  The learner's text is kept in localStorage per page + index, so it survives reloads.
*/
(function () {
  function init() {
    document.querySelectorAll(".reveal").forEach((box, i) => {
      const model = box.querySelector(".model");
      const key = "reveal:" + location.pathname + ":" + i;
      const ta = document.createElement("textarea");
      ta.rows = 4;
      ta.placeholder = "Write your answer first. Then compare.";
      ta.value = localStorage.getItem(key) || "";
      ta.addEventListener("input", () => {
        localStorage.setItem(key, ta.value);
        btn.disabled = ta.value.trim().length < 10;
      });
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Compare with model answer";
      btn.disabled = ta.value.trim().length < 10;
      btn.addEventListener("click", () => {
        model.classList.add("shown");
        btn.textContent = "Compare: what did you miss, what did you add?";
        btn.disabled = true;
      });
      box.insertBefore(ta, model);
      box.insertBefore(btn, model);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
