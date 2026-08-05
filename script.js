    const track = document.querySelector(".carousel-container");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    next.addEventListener("click", () => {
      track.scrollBy({
        left: 350,
        behavior: "smooth",
      });
    });

    prev.addEventListener("click", () => {
      track.scrollBy({
        left: -350,
        behavior: "smooth",
      });
    });