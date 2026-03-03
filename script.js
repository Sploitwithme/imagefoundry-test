const topBurger = document.getElementById("topBurger");
const infoBox = document.getElementById("infoBox");
const contactBtn = document.getElementById("contactBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

      // Fade out top burger
      topBurger.classList.add("opacity-0", "-translate-y-2");

      // Fade in info + contact
      infoBox.classList.remove("opacity-0", "translate-y-2", "pointer-events-none");
      contactBtn.classList.remove("opacity-0", "translate-y-2", "pointer-events-none");

    } else {

      // Reset top burger
      topBurger.classList.remove("opacity-0", "-translate-y-2");

      // Hide info + contact smoothly
      infoBox.classList.add("opacity-0", "translate-y-2", "pointer-events-none");
      contactBtn.classList.add("opacity-0", "translate-y-2", "pointer-events-none");

    }

  });