// Category filter for the Shop page. Cards are built by Jekyll; this only shows or hides them.
{
  const chips = document.getElementById("chips");
  const cards = document.querySelectorAll("#grid .card");
  if (chips) {
    chips.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      const c = b.dataset.c;
      for (const x of chips.querySelectorAll("button")) x.setAttribute("aria-pressed", x === b);
      for (const card of cards) card.hidden = c !== "All" && card.dataset.c !== c;
    });
  }
}
