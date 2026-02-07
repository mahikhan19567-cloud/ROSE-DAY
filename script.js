const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const nextBtn = document.getElementById("nextBtn");
const retryBtn = document.getElementById("retryBtn");

const letterBtn = document.getElementById("letterBtn");
const letterPopup = document.getElementById("letterPopup");
const closeLetter = document.getElementById("closeLetter");

let noClickCount = 0;

/* No button behavior */

noBtn.addEventListener("click", () => {
  noClickCount++;

  if (noClickCount === 1) {
    noBtn.textContent = "Think again";
  } else if (noClickCount === 2) {
    noBtn.textContent = "Please click Yes";
  }
});

/* Yes button */

yesBtn.addEventListener("click", () => {
  page1.classList.remove("active");
  page2.classList.add("active");
});

/* Letter popup */

letterBtn.addEventListener("click", () => {
  letterPopup.style.display = "flex";
});

closeLetter.addEventListener("click", () => {
  letterPopup.style.display = "none";
});

/* Next page */

nextBtn.addEventListener("click", () => {
  page2.classList.remove("active");
  page3.classList.add("active");
  createBalloons();
});

/* Retry */

retryBtn.addEventListener("click", () => {
  page3.classList.remove("active");
  page1.classList.add("active");
  noClickCount = 0;
  noBtn.textContent = "No";
});

/* Balloon generator */

function createBalloons() {
  const container = document.querySelector(".balloon-container");
  container.innerHTML = "";

  const emojis = ["🎈", "🎀", "🌸", "💗"];

  for (let i = 0; i < 20; i++) {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.textContent =
      emojis[Math.floor(Math.random() * emojis.length)];

    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.animationDuration =
      5 + Math.random() * 5 + "s";

    container.appendChild(balloon);
  }
}

