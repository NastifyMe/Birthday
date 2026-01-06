// фон
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

let w = (canvas.width = window.innerWidth);
let h = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
});

// Создаем точки
const points = [];
const POINTS_COUNT = 80;

for (let i = 0; i < POINTS_COUNT; i++) {
  points.push({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.5, // скорость по X
    vy: (Math.random() - 0.5) * 0.5, // скорость по Y
    size: Math.random() * 2 + 1, // размер точки
  });
}

// Анимация
function animate() {
  ctx.clearRect(0, 0, w, h);
  points.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;

    // отражение от границ
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;

    // рисуем точку
    ctx.fillStyle = "rgba(0, 240, 255, 0.7)"; // неон голубой
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(animate);
}

animate();

// Login

const containerLogin = document.querySelector(".container_login");
const inputLogin = document.querySelector(".inputLogin");
const btnLog = document.querySelector(".btnLog");
const container = document.getElementById("container");
const error = document.querySelector(".error");

function showLogin() {
  if (inputLogin.value === "MejorPapa") {
    containerLogin.style.display = "none";
    container.classList.remove("hidden");
    type();
  } else {
    error.textContent = "Неверный пароль ❌";
    inputLogin.value = "";
  }
}

btnLog.addEventListener("click", (e) => {
  if (e) {
    showLogin();
  }
});

// Hero

const text = `С днем рождение, любимый папочка❤️
Желаю: здоровья 💪; много денег 🤑; Пусть спина не болит,
интернет не тупит и побольше проводить время с семьей.
Если хочешь увидеть главный подарок,
тебе нужно пройти мини квест`;
let i = 0;
const el = document.getElementById("type");
function type() {
  if (i < text.length) {
    el.textContent += text[i++];
    setTimeout(type, 50);
  }
}

const btnHero = document.querySelector(".btnHero");
const progress = document.getElementById("progress");
btnHero.addEventListener("click", () => {
  progress.scrollIntoView({ behavior: "smooth" });
});

// Progress

const progressCount = document.querySelector(".progressCount");
const progressFill = document.querySelector(".progressFill");

const totalTasks = 3;
let completedTasks = 0;

function completeTaks() {
  if (completedTasks < totalTasks) {
    completedTasks++;
    const percent = (completedTasks / totalTasks) * 100;

    progressFill.style.width = percent + "%";
    progressCount.textContent = completedTasks;

    if (percent >= 100) {
      showGift();
    }
  }
}

// Modal

const modal = document.getElementById("taskModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

const tasks = {
  click: document.querySelector(".taskClick"),
  question: document.querySelector(".taskQuestion"),
  quiz: document.querySelector(".taskQuiz"),
};

function openModal(title, text, type) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  Object.values(tasks).forEach((t) => (t.style.display = "none"));
  tasks[type].style.display = "block";
  modal.classList.add("active");
  resetEmoji();
}

function closeModal() {
  modal.classList.remove("active");
}

// Закрытие по клику на фон
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// CLICK
let clicks = 0;
const need = 5;
document.getElementById("emoji").onclick = () => {
  clicks++;
  document.getElementById(
    "clickInfo"
  ).textContent = `Нажато: ${clicks}/ ${need}`;
  if (clicks >= need) {
    setTimeout(() => {
      completeTaskAndClose();
    }, 500);
  }
};

function resetEmoji() {
  clicks = 0;
  document.getElementById("clickInfo").textContent = `Нажми ${need} раз`;
}

// QUESTION
const inputQuestion = document.getElementById("inputQuestion");
const btnQuestion = document.querySelector(".btnQuestion");
const questionError = document.querySelector(".questionError");

function questionFunc() {
  if (inputQuestion.value === "Руслан") {
    setTimeout(() => {
      completeTaskAndClose();
    }, 500);
  } else {
    questionError.textContent = "Неправильно ❌";
  }
}
btnQuestion.addEventListener("click", () => {
  questionError.textContent = "";
  questionFunc();
});

function completeTaskAndClose() {
  closeModal();
  completeTaks();
}
// QUIZ

const inputQuiz = document.getElementById("inputQuiz");
const btnQuiz = document.querySelector(".btnQuiz");
const quizError = document.querySelector(".quizError");

function quizFunc() {
  if (inputQuiz.value === "CuantoCuesta") {
    setTimeout(() => {
      completeTaskAndClose();
    }, 500);
  } else {
    quizError.textContent = "Неправильно ❌";
  }
}
btnQuiz.addEventListener("click", () => {
  quizFunc();
});

// Gift
const containerGift = document.getElementById("container-gift");

function showGift() {
  containerGift.classList.remove("hidden");
}

const giftContent = document.getElementById("giftContent");
const gift = document.querySelector(".giftImg");
const items = document.querySelectorAll(".item-gift");

gift.addEventListener("click", () => {
  music.currentTime = 0; 
  music.play();

  gift.style.pointerEvents = "none";
  gift.style.opacity = "0";
  gift.style.transform = "scale(0.5)";

  showConfetti();

  setTimeout(() => {
    gift.style.display = "none";
    giftContent.classList.remove("hidden-gift");

    items.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add("show");
      }, index * 400);
    });
  }, 400);
});

function showConfetti() {
  for (let i = 0; i < 100; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = ["#facc15", "#22d3ee", "#f472b6", "#4ade80"][i % 4];
    c.style.animationDuration = 3 + Math.random() * 3 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6000);
  }
}

const music = document.getElementById("birthdayMusic");
