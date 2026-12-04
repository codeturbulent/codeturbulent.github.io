/* The old Code Turbulent interactions, cleaned up. */

function showsocial() {
  document.getElementById("inner").style.display = "block";
  document.getElementById("socialshow").style.display = "none";
  document.getElementById("socialhide").style.display = "block";
}

function hidesocial() {
  document.getElementById("inner").style.display = "none";
  document.getElementById("socialshow").style.display = "block";
  document.getElementById("socialhide").style.display = "none";
}

const roles = [
  "Full-Stack Developer",
  "Open-Source Tinkerer",
  "Community Builder",
  "Problem Solver",
  "Student",
];

const changing = document.getElementById("changing");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (changing) {
  if (reducedMotion.matches) {
    changing.textContent = roles[0];
  } else {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const type = () => {
      const word = roles[roleIndex];
      changing.textContent = word.slice(0, charIndex);

      if (!deleting && charIndex < word.length) {
        charIndex += 1;
        window.setTimeout(type, 85);
      } else if (!deleting) {
        deleting = true;
        window.setTimeout(type, 1600);
      } else if (charIndex > 0) {
        charIndex -= 1;
        window.setTimeout(type, 40);
      } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(type, 350);
      }
    };

    type();
  }
}

const cards = [...document.querySelectorAll(".card")];
const arrows = document.querySelectorAll(".arrow-left, .arrow-right");
let currentCardIndex = 0;

function showCard(index, scroll = true) {
  cards.forEach((card) => card.removeAttribute("id"));
  currentCardIndex = (index + cards.length) % cards.length;
  cards[currentCardIndex].setAttribute("id", "active");
  if (scroll) {
    cards[currentCardIndex].scrollIntoView({
      behavior: reducedMotion.matches ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  }
}

function showNextCard() {
  showCard(currentCardIndex + 1);
}

function showPreviousCard() {
  showCard(currentCardIndex - 1);
}

if (cards.length) {
  showCard(0, false);
  arrows.forEach((arrow) => {
    arrow.addEventListener("click", () => {
      if (arrow.classList.contains("arrow-left")) showPreviousCard();
      else showNextCard();
    });
  });
}

const year = document.getElementById("copyright-year");
if (year) year.textContent = new Date().getFullYear();