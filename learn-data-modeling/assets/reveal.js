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
  // Storage can be missing or blocked: the page must still work without it.
  function load(key) { try { return localStorage.getItem(key) || ""; } catch { return ""; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch { /* not kept */ } }

  function init() { document.querySelectorAll("main").forEach(initPage); }

  function initPage(page) {
    page.querySelectorAll(".reveal").forEach((box, i) => {
      const model = box.querySelector(".model");
      const key = "reveal:" + (page.id || location.pathname) + ":" + i;
      const ta = document.createElement("textarea");
      ta.rows = 4;
      ta.id = "reveal-" + (page.id || "page") + "-" + i;
      ta.setAttribute("aria-label", "Your answer");
      ta.placeholder = "Write your answer first. Then compare.";
      ta.value = load(key);
      ta.addEventListener("input", () => {
        save(key, ta.value);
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
