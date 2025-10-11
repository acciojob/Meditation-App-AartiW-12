const playBtn = document.querySelector(".play");
const timeDisplay = document.querySelector(".time-display");
const timeButtons = document.querySelectorAll(".time-select button");
const soundButtons = document.querySelectorAll(".sound-picker button");

const beachAudio = document.getElementById("beach");
const rainAudio = document.getElementById("rain");
const beachVideo = document.getElementById("beachVideo");
const rainVideo = document.getElementById("rainVideo");

let currentAudio = beachAudio;
let currentVideo = beachVideo;
let fakeDuration = 600;
let currentTime = 0;
let timerInterval = null;

rainVideo.style.display = "none";
rainAudio.pause();
rainAudio.currentTime = 0;

function updateTimeDisplay() {
  const elapsed = fakeDuration - currentTime;
  const mins = Math.floor(elapsed / 60);
  const secs = Math.floor(elapsed % 60);
  timeDisplay.textContent = `${mins}:${secs < 10 ? "0" + secs : secs}`;
  if (currentTime >= fakeDuration) stopMedia();
}

function startTimer() {
  updateTimeDisplay();
  timerInterval = setInterval(() => {
    currentTime++;
    updateTimeDisplay();
  }, 1000);
}

function stopMedia() {
  clearInterval(timerInterval);
  currentAudio.pause();
  currentVideo.pause();
  currentTime = 0;
  playBtn.textContent = "▶";
  updateTimeDisplay();
}

playBtn.addEventListener("click", () => {
  if (!timerInterval) {
    currentAudio.play().catch(() => {});
    currentVideo.play();
    playBtn.textContent = "❚❚";
    startTimer();
  } else {
    stopMedia();
  }
});

timeButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    fakeDuration = this.getAttribute("data-time") / 1000;
    currentTime = 0;
    updateTimeDisplay();
  });
});

soundButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    stopMedia();
    beachVideo.style.display = "none";
    rainVideo.style.display = "none";
    if (this.classList.contains("rain")) {
      currentAudio = rainAudio;
      currentVideo = rainVideo;
      rainVideo.style.display = "block";
    } else if (this.classList.contains("beach")) {
      currentAudio = beachAudio;
      currentVideo = beachVideo;
      beachVideo.style.display = "block";
    }
    currentTime = 0;
    updateTimeDisplay();
  });
});

updateTimeDisplay();
