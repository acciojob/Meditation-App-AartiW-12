//your JS code here. If required.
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

rainVideo.style.display = "none";
rainAudio.pause();
rainAudio.currentTime = 0;


playBtn.addEventListener("click", () => {
  if (currentAudio.paused) {
    currentAudio.play();
    currentVideo.play();
    playBtn.textContent = "❚❚";
  } else {
    currentAudio.pause();
    currentVideo.pause();
    playBtn.textContent = "▶"; 
  }
});


timeButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    fakeDuration = this.getAttribute("data-time") / 1000; 
    const mins = Math.floor(fakeDuration / 60);
    const secs = Math.floor(fakeDuration % 60);
    timeDisplay.textContent = `${mins}:${secs}`;
  });
});

soundButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    beachAudio.pause();
    rainAudio.pause();
    beachVideo.pause();
    rainVideo.pause();

    beachAudio.currentTime = 0;
    rainAudio.currentTime = 0;

    if (this.classList.contains("rain")) {
      currentAudio = rainAudio;
      currentVideo = rainVideo;
      rainVideo.style.display = "block";
      beachVideo.style.display = "none";
    } else if (this.classList.contains("beach")) {
      currentAudio = beachAudio;
      currentVideo = beachVideo;
      beachVideo.style.display = "block";
      rainVideo.style.display = "none";
    }

    playBtn.textContent = "▶";
    timeDisplay.textContent = "10:0";
  });
});

function updateTimer() {
  currentAudio.ontimeupdate = () => {
    const currentTime = currentAudio.currentTime;
    const elapsed = fakeDuration - currentTime;
    const mins = Math.floor(elapsed / 60);
    const secs = Math.floor(elapsed % 60);
    timeDisplay.textContent = `${mins}:${secs < 10 ? "0" + secs : secs}`;

    if (currentTime >= fakeDuration) {
      currentAudio.pause();
      currentVideo.pause();
      currentAudio.currentTime = 0;
      playBtn.textContent = "▶";
    }
  };
}

updateTimer();
