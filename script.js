// ১. আমাদের বিশেষ দিন কনফিগারেশন (এখানে আপনার তারিখ পরিবর্তন করুন)
const RELATIONSHIP_START = new Date("2024-10-7/11T00:00:00"); // YYYY-MM-DD format

const bgMusic = document.getElementById("bg-music");
const songStatus = document.getElementById("song-status");

// Music Toggle Button
document.getElementById("music-toggle").addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    songStatus.textContent = "Playing ♪";
  } else {
    bgMusic.pause();
    songStatus.textContent = "Paused";
  }
});

// পেজের যেকোনো জায়গায় প্রথম ক্লিকে গান চালু করার জন্য
document.body.addEventListener("click", () => {
  if (bgMusic.paused && songStatus.textContent === "Click 🎵 to Play") {
    bgMusic.play().then(() => {
      songStatus.textContent = "Playing ♪";
    }).catch(() => {});
  }
}, { once: true });

// ২. Live Love Counter
function updateCounter() {
  const now = new Date();
  const diff = now - RELATIONSHIP_START;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
setInterval(updateCounter, 1000);
updateCounter();

// ৩. 3D Gift Surprise
const giftBox = document.getElementById("gift-box");
const giftReveal = document.getElementById("gift-reveal");
giftBox.addEventListener("click", () => {
  giftBox.classList.toggle("open");
  giftReveal.classList.remove("hidden");
});

// ৪. Our Universe Interactive Stars
document.querySelectorAll(".star-node").forEach(star => {
  star.addEventListener("click", () => {
    document.getElementById("star-display").textContent = star.getAttribute("data-msg");
  });
});

// ৫. Relationship Quiz
function checkAnswer(isCorrect) {
  const res = document.getElementById("quiz-result");
  if (isCorrect) {
    res.style.color = "#e5c17b";
    res.textContent = "একদম সঠিক! মালিহাই অনিকের পুরো পৃথিবী ❤️";
  } else {
    res.style.color = "#ff6b81";
    res.textContent = "উঁহু! উত্তরটা তো শুধুই মালিহা 😊";
  }
}

// ৬. Hero Starfield Canvas
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const stars = Array.from({ length: 120 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 1.8,
  alpha: Math.random()
}));

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    s.alpha += (Math.random() - 0.5) * 0.05;
    s.alpha = Math.max(0.1, Math.min(1, s.alpha));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(229, 193, 123, ${s.alpha})`;
    ctx.fill();
  });
  requestAnimationFrame(animateStars);
}
animateStars();
