// =====================================
// ELEMENTS
// =====================================

const form = document.getElementById("welcomeForm");
const password = document.getElementById("password");
const message = document.getElementById("message");

const welcomeScreen = document.querySelector(".welcome-container");
const messageScreen = document.getElementById("messageScreen");
const treeScreen = document.getElementById("treeScreen");

const nextButton = document.getElementById("nextButton");
const unlockButton = form.querySelector('button[type="submit"]');

// =====================================
// COUNTDOWN TARGET
// =====================================

const nowAtStart = new Date();

const newYearTarget = new Date(
    nowAtStart.getFullYear() + 1,
    0, 1, 0, 0, 0
);

// =====================================
// WEBSITE LOCK
// =====================================

// إخفاء كل الشاشات الداخلية قبل انتهاء العداد
messageScreen.classList.remove("show");
treeScreen.classList.remove("show");

messageScreen.style.display = "none";
treeScreen.style.display = "none";

// قفل زر Unlock في البداية
unlockButton.disabled = true;

// =====================================
// UNLOCK
// =====================================

function updateUnlockButton() {
    const countdownFinished = Date.now() >= newYearTarget.getTime();

    unlockButton.disabled = !countdownFinished;

    if (!countdownFinished) {
        message.textContent = "";
    }
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (Date.now() < newYearTarget.getTime()) {
        message.textContent = "Please wait until the countdown ends ♡";
        return;
    }

    if (password.value.trim() === "") {
        message.textContent = "Please enter the password ♡";
        return;
    }

    message.textContent = "";

    welcomeScreen.style.display = "none";

    messageScreen.style.display = "";
    messageScreen.classList.add("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// =====================================
// NEXT BUTTON
// =====================================

nextButton.addEventListener("click", function() {

    messageScreen.classList.remove("show");
    messageScreen.style.display = "none";

    treeScreen.style.display = "";
    treeScreen.classList.add("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// =====================================
// SNOW ANIMATION
// =====================================

function startSnow() {
    const snowContainer = document.createElement("div");

    snowContainer.id = "snowContainer";
    snowContainer.className = "snow-container";

    messageScreen.prepend(snowContainer);

    for (let i = 0; i < 45; i++) {
        const snow = document.createElement("span");

        snow.className = "snowflake";
        snow.textContent = "❄";
        snow.style.left = Math.random() * 100 + "%";
        snow.style.animationDuration =
            (5 + Math.random() * 6) + "s";
        snow.style.animationDelay =
            -(Math.random() * 10) + "s";
        snow.style.fontSize =
            (10 + Math.random() * 10) + "px";

        snowContainer.appendChild(snow);
    }
}

startSnow();

// =====================================
// FLOATING HEARTS
// =====================================

function startHearts() {
    const heartsContainer = document.createElement("div");

    heartsContainer.className = "hearts-container";
    messageScreen.prepend(heartsContainer);

    const symbols = ["♡", "♥", "❤"];

    for (let i = 0; i < 12; i++) {
        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent = symbols[i % symbols.length];
        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDuration =
            (5 + Math.random() * 5) + "s";
        heart.style.animationDelay =
            -(Math.random() * 8) + "s";
        heart.style.fontSize =
            (12 + Math.random() * 12) + "px";

        heartsContainer.appendChild(heart);
    }
}

startHearts();

// =====================================
// IMAGE PREVIEW
// =====================================

const imagePreview = document.getElementById("imagePreview");
const previewImage = document.getElementById("previewImage");
const closePreview = document.getElementById("closePreview");

const treePhotos = document.querySelectorAll(".tree-photo img");

treePhotos.forEach(function(photo) {
    photo.addEventListener("click", function() {
        previewImage.src = photo.src;
        previewImage.alt = photo.alt;

        imagePreview.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

closePreview.addEventListener("click", closeImagePreview);

imagePreview.addEventListener("click", function(event) {
    if (event.target === imagePreview) {
        closeImagePreview();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeImagePreview();
    }
});

function closeImagePreview() {
    imagePreview.classList.remove("active");
    document.body.style.overflow = "";
}

// =====================================
// NEW YEAR COUNTDOWN + AUTO UNLOCK
// =====================================

function updateCountdown() {
    const difference = newYearTarget.getTime() - Date.now();

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        updateUnlockButton();
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    updateUnlockButton();
}

updateCountdown();
setInterval(updateCountdown, 1000);

// =====================================
// INTERACTIVE CHRISTMAS GIFT
// =====================================

const treeGift = document.getElementById("treeGift");
const giftSurprise = document.getElementById("giftSurprise");
const closeGift = document.getElementById("closeGift");

treeGift.addEventListener("click", function() {
    giftSurprise.classList.add("active");
});

closeGift.addEventListener("click", function() {
    giftSurprise.classList.remove("active");
});

// =====================================
// BEAUTIFUL DAYS COUNTER
// =====================================

const startDate = new Date(2023, 7, 24, 0, 0, 0);

function animateNumber(id, value) {
    const element = document.getElementById(id);
    const newValue = String(value);

    if (element.textContent !== newValue) {
        element.classList.remove("flip");

        void element.offsetWidth;

        element.textContent = newValue;
        element.classList.add("flip");
    }
}

function updateBeautifulDays() {
    const now = new Date();
    const difference = Math.max(0, now - startDate);

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    animateNumber("loveDays", days);
    animateNumber("loveHours", String(hours).padStart(2, "0"));
    animateNumber("loveMinutes", String(minutes).padStart(2, "0"));
    animateNumber("loveSeconds", String(seconds).padStart(2, "0"));
}

updateBeautifulDays();
setInterval(updateBeautifulDays, 1000);

// =====================================
// BOOK MEMORIES - ARABIC
// =====================================

const memoryPhotos = [
    "WhatsApp Image 2026-10-07 at 2.50.01 AM (2).jpeg",
    "WhatsApp Image 2026-10-07 at 2.50.13 AM.jpeg",
    "WhatsApp Image 2026-10-07 at 2.50.48 AM (2).jpeg",
    "WhatsApp Image 2026-10-07 at 2.50.53 AM.jpeg",
    "WhatsApp Image 2026-10-07 at 2.50.54 AM (3).jpeg",
    "WhatsApp Image 2026-12-30 at 6.25.30 PM.jpeg"
];

const memoryTitles = [
    "أول ذكرى جميلة",
    "لحظات مميزة",
    "ضحكة من القلب",
    "يوم لا يُنسى",
    "أجمل التفاصيل",
    "حكايتنا مستمرة"
];

const memoryTexts = [
    "لحظة جميلة تستحق أن تبقى في القلب ♡",
    "في لحظات بتفضل حلوة مهما عدى الوقت ✨",
    "السعادة ساعات بتكون في أبسط التفاصيل.",
    "ذكرى جميلة من حكايتنا.",
    "كل صورة وراها حكاية.",
    "ولسه أجمل الذكريات جاية ❤️"
];

let currentMemory = 0;
let isTurning = false;

const cover = document.querySelector(".book-cover");
const pages = document.getElementById("bookPages");
const controls = document.getElementById("bookControls");

const leftPage = document.querySelector(".left-page");
const rightPage = document.querySelector(".right-page");

const finalPage = document.getElementById("finalMemoryPage");

// OPEN BOOK
document.getElementById("openMemoryBook").addEventListener("click", function() {
    cover.style.display = "none";
    pages.style.display = "block";
    controls.style.display = "flex";

    currentMemory = 0;
    showMemories();
});

// SHOW BOOK PAGES
function showMemories() {

    if (currentMemory === 6) {
        leftPage.style.display = "none";
        rightPage.style.display = "none";

        finalPage.style.display = "flex";
        finalPage.classList.add("active");

        document.getElementById("bookCounter").textContent = "THE END ♡";

        document.getElementById("prevPage").disabled = false;
        document.getElementById("nextPage").disabled = true;

        return;
    }

    finalPage.classList.remove("active");
    finalPage.style.display = "none";

    leftPage.style.display = "";
    rightPage.style.display = "";

    const left = currentMemory;
    const right = currentMemory + 1;

    document.getElementById("leftPhoto").src = memoryPhotos[left];
    document.getElementById("rightPhoto").src = memoryPhotos[right];

    document.getElementById("leftNumber").textContent =
        String(left + 1).padStart(2, "0");

    document.getElementById("rightNumber").textContent =
        String(right + 1).padStart(2, "0");

    document.getElementById("leftTitle").textContent = memoryTitles[left];
    document.getElementById("rightTitle").textContent = memoryTitles[right];

    document.getElementById("leftText").textContent = memoryTexts[left];
    document.getElementById("rightText").textContent = memoryTexts[right];

    document.getElementById("bookCounter").textContent =
        `${String(left + 1).padStart(2, "0")} - ${String(right + 1).padStart(2, "0")} / 06`;

    document.getElementById("prevPage").disabled = currentMemory === 0;
    document.getElementById("nextPage").disabled = false;
}

// TURN BOOK PAGES
function turnBook(direction) {

    if (isTurning) return;

    if (direction === "next" && currentMemory >= 6) return;
    if (direction === "prev" && currentMemory <= 0) return;

    if (direction === "prev" && currentMemory === 6) {
        currentMemory = 4;
        showMemories();
        return;
    }

    isTurning = true;

    leftPage.classList.add(
        direction === "next" ? "turn-next" : "turn-prev"
    );

    rightPage.classList.add(
        direction === "next" ? "turn-next" : "turn-prev"
    );

    setTimeout(function() {

        if (direction === "next" && currentMemory === 4) {
            currentMemory = 6;
        } else {
            currentMemory += direction === "next" ? 2 : -2;
        }

        leftPage.classList.remove("turn-next", "turn-prev");
        rightPage.classList.remove("turn-next", "turn-prev");

        showMemories();

        isTurning = false;

    }, 750);
}

// BOOK BUTTONS
document.getElementById("nextPage").addEventListener("click", function() {
    turnBook("next");
});

document.getElementById("prevPage").addEventListener("click", function() {
    turnBook("prev");
});

// =====================================
// CINEMATIC FINAL REVEAL
// =====================================

const finalSection = document.getElementById("finalSurprise");

if (finalSection) {
    const finalObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                finalSection.classList.add("show-final");
            }
        });
    }, {
        threshold: 0.25
    });

    finalObserver.observe(finalSection);
}

// =====================================
// CHRISTMAS MUSIC PLAYER
// =====================================

const christmasMusic = document.getElementById("christmasMusic");
const musicToggle = document.getElementById("musicToggle");

if (christmasMusic && musicToggle) {

    christmasMusic.volume = 0.35;

    musicToggle.addEventListener("click", async () => {

        if (christmasMusic.paused) {

            try {
                await christmasMusic.play();

                musicToggle.classList.add("playing");
                musicToggle.textContent = "🎶";

            } catch (error) {
                console.log("Music playback failed:", error);
            }

        } else {

            christmasMusic.pause();

            musicToggle.classList.remove("playing");
            musicToggle.textContent = "🎵";
        }
    });
}