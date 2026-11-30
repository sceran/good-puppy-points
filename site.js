// The hero star plays like the app: tap a mini star, the total jumps.
(() => {
  const body = document.getElementById("big");
  const score = document.getElementById("score");
  if (!body || !score) return;
  const star = body.parentElement;
  let total = Number(score.textContent) || 163;

  document.querySelectorAll(".mini[data-points]").forEach((button) => {
    button.addEventListener("click", () => {
      const points = Number(button.dataset.points);
      total = total + points > 99999 ? 163 : total + points;
      score.textContent = String(total);
      score.classList.toggle("long", total > 9999);

      body.classList.remove("bump");
      void body.offsetWidth;
      body.classList.add("bump");

      const pop = document.createElement("span");
      pop.className = "pop";
      pop.textContent = "+" + points;
      pop.setAttribute("aria-hidden", "true");
      pop.addEventListener("animationend", () => pop.remove());
      star.appendChild(pop);
    });
  });
})();
