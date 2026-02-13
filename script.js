const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const heartsContainer = document.getElementById("hearts");
const card = document.querySelector(".card");

yesBtn.addEventListener("click", () => {
  window.location.href = "quiz.html";
});


function moveNoButton() {
  noBtn.style.position = "absolute";

  const cardRect = card.getBoundingClientRect();
  const padding = 12;

  const maxX = cardRect.width - noBtn.offsetWidth - padding;
  const maxY = cardRect.height - noBtn.offsetHeight - padding;

  const x = Math.random() * maxX + padding;
  const y = Math.random() * maxY + padding;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
});


function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = Math.random() > 0.5 ? "💗" : "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-20px";

  const duration = Math.random() * 3 + 3;
  heart.style.animationDuration = duration + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), duration * 1000);
}

setInterval(createHeart, 380);
