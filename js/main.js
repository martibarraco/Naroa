(function () {
  const track = document.querySelector(".product-track");
  const prev = document.querySelector(".carousel-nav--prev");
  const next = document.querySelector(".carousel-nav--next");

  if (!track || !prev || !next) return;

  function scrollByCard(direction) {
    const card = track.querySelector(".product-card");
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  prev.addEventListener("click", function () {
    scrollByCard(-1);
  });

  next.addEventListener("click", function () {
    scrollByCard(1);
  });
})();
