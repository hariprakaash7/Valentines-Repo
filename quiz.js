const form = document.getElementById("quizForm");
const result = document.getElementById("result");
const letter = document.getElementById("letter");
const heartsContainer = document.getElementById("hearts");

const answers = {
  q1: "red",
  q2: "chicken",
  q3: "ooty"
};

function normalize(s) {
  return (s || "").trim().toLowerCase();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const a1 = normalize(document.getElementById("q1").value);
  const a2 = normalize(document.getElementById("q2").value);
  const a3 = normalize(document.getElementById("q3").value);


  const ok =
    a1 === answers.q1 &&
    a2 === answers.q2 &&
    a3 === answers.q3;

  if (ok) {
    result.classList.add("hidden");
    letter.classList.remove("hidden");
    spamHearts();
  } else {
    letter.classList.add("hidden");
    result.classList.remove("hidden");
    result.textContent = "Oops 😭 Not all answers are correct. Try again 💖";
  }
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

setInterval(createHeart, 420);

function spamHearts() {
  for (let i = 0; i < 35; i++) {
    setTimeout(createHeart, i * 60);
  }
}
