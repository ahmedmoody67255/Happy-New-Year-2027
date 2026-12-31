const CORRECT_CODE = "67255";
const START_DATE = new Date("2024-04-24T00:00:00").getTime();

const input = document.getElementById("passcode");
const errorMsg = document.getElementById("error-msg");
const lockBox = document.getElementById("lock-box");
const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const unlockBtn = document.getElementById("unlock-btn");

function normalizeDigits(value) {
    return value
        .trim()
        .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
        .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776));
}

function unlock() {
    const code = normalizeDigits(input.value);
    if (code === CORRECT_CODE) {
        lockScreen.style.display = "none";
        mainContent.hidden = false;
        errorMsg.textContent = "";
        startCounter();
    } else {
        errorMsg.textContent = "الرقم غلط يا قمر، جربي تاني 😉";
        lockBox.classList.remove("shake");
        void lockBox.offsetWidth;
        lockBox.classList.add("shake");
        input.value = "";
        input.focus();
    }
}

unlockBtn.addEventListener("click", unlock);
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") unlock();
});

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCounter() {
    const diff = Math.max(0, Date.now() - START_DATE);
    daysEl.textContent = Math.floor(diff / 86400000);
    hoursEl.textContent = Math.floor((diff % 86400000) / 3600000);
    minutesEl.textContent = Math.floor((diff % 3600000) / 60000);
    secondsEl.textContent = Math.floor((diff % 60000) / 1000);
}

let counterInterval = null;
function startCounter() {
    updateCounter();
    if (!counterInterval) {
        counterInterval = setInterval(updateCounter, 1000);
    }
}

// إنشاء الورد والتلج والقلوب (مخفف لسرعة الأداء)
const fallingContainer = document.getElementById("falling-items");
const symbols = ["🌹", "🌸", "❄️", "❅", "♥", "❤️", "💕"];
const fragment = document.createDocumentFragment();

for (let i = 0; i < 24; i++) {
    const item = document.createElement("div");
    item.className = "falling-item";
    item.textContent = symbols[i % symbols.length];
    item.style.left = `${(i * 4.2) % 100}vw`;
    item.style.fontSize = `${14 + (i % 4) * 4}px`;
    item.style.animationDuration = `${8 + (i % 6)}s`;
    item.style.animationDelay = `${-(i % 8)}s`;
    fragment.appendChild(item);
}
fallingContainer.appendChild(fragment);
