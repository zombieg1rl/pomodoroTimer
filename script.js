const timerDisplay = document.getElementById("timer");
const statusDisplay = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

const workTime = 25;
const breakTime = 5;
let workDuration = workTime * 60; //time in seconds
let breakDuration = breakTime * 60; //seconds
let isWorkTime = true;
let timeLeft = workDuration;
let timer = null;

function updateTimerDisplay(){
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");

    timerDisplay.textContent = `${minutes}:${seconds}`;
}

function toggleStatus() {
    isWorkTime = !isWorkTime;
    timeLeft = isWorkTime ? workDuration : breakDuration;
    statusDisplay.textContent = isWorkTime ? "Focus Time" : "Break Time";
}

function startTimer() {
    timer = setInterval(()=> {
        if(timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else{
            stopTimer();
            toggleStatus();
            updateTimerDisplay();
            startTimer();
        }
    }, 1000)
}

function stopTimer(){
    clearInterval(timer);
    timer = null;
}

function pauseTimer(){
    stopTimer();
}
function resetTimer(){
    pauseTimer();
    timeLeft = workDuration;
    updateTimerDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateTimerDisplay();