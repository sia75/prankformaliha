// ১. সম্পর্কের শুরুর তারিখ সেট করুন (YYYY-MM-DDTHH:MM:SS)
const relationshipStartDate = new Date("2024-10-07-11T00:00:00").getTime();

function updateLoveCounter() {
    const now = new Date().getTime();
    const distance = now - relationshipStartDate;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
}
setInterval(updateLoveCounter, 1000);
updateLoveCounter();

// ২. রোমান্টিক মিউজিক প্লেয়ার কন্ট্রোল
const musicBtn = document.getElementById("music-toggle");
const bgMusic = document.getElementById("bg-music");
let isPlaying = false;

musicBtn.addEventListener("click", () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.innerText = "🎵 Play Music";
    } else {
        bgMusic.play();
        musicBtn.innerText = "⏸ Pause Music";
    }
    isPlaying = !isPlaying;
});

// ৩. 3D গিফট বক্স সারপ্রাইজ
const giftBox = document.getElementById("gift-box");
const giftMsg = document.getElementById("gift-message");

giftBox.addEventListener("click", () => {
    giftMsg.classList.remove("hidden");
    giftBox.style.transform = "scale(1.1)";
});

// ৪. আওয়ার ইউনিভার্স ইন্টারঅ্যাকশন
const starBtns = document.querySelectorAll(".star-btn");
const starDisplay = document.getElementById("star-display");

starBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        starDisplay.innerText = btn.getAttribute("data-msg");
    });
});

// ৫. রিলেশনশিপ কুইজ
const quizData = [
    {
        q: "আমাদের দুজনের মধ্যে কে আগে ভালোবাসার কথা প্রকাশ করেছিল?",
        options: ["অনিক", "মালিহা", "দুজনেই একসাথে"],
        ans: "সঠিক উত্তর যাই হোক, ভালোবাসাটা দুজনেরই সমান! ❤️"
    },
    {
        q: "আমাদের সবচেয়ে প্রিয় সময় কোনটি?",
        options: ["রাতের দীর্ঘ আলাপ", "একসাথে ঘুরতে যাওয়া", "চোখে চোখ রেখে চুপ থাকা"],
        ans: "তোমার সাথে কাটানো প্রতিটি মুহূর্তই সেরা! ✨"
    }
];

let currentQuiz = 0;
const qEl = document.getElementById("quiz-question");
const optEl = document.getElementById("quiz-options");
const resEl = document.getElementById("quiz-result");

function loadQuiz() {
    const item = quizData[currentQuiz];
    qEl.innerText = item.q;
    optEl.innerHTML = "";
    resEl.innerText = "";

    item.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt";
        btn.innerText = opt;
        btn.onclick = () => {
            resEl.innerText = item.ans;
            setTimeout(() => {
                currentQuiz = (currentQuiz + 1) % quizData.length;
                loadQuiz();
            }, 2500);
        };
        optEl.appendChild(btn);
    });
}
loadQuiz();

// ৬. ব্যাকগ্রাউন্ড ইউনিভার্স স্টার অ্যানিমেশন
const canvas = document.getElementById("universe-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5,
    alpha: Math.random()
}));

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 229, 171, ${s.alpha})`;
        ctx.fill();
        s.alpha += (Math.random() - 0.5) * 0.05;
        if (s.alpha < 0.1) s.alpha = 0.1;
        if (s.alpha > 1) s.alpha = 1;
    });
    requestAnimationFrame(animateStars);
}
animateStars();
