/* ========================================================================================================
                                          Custom Pomodoro Timer
 ======================================================================================================== */

const currentMin = document.querySelector('.current-time .minute');
const currentSec = document.querySelector('.current-time .second');
const addCustomTimeBtn = document.querySelector('.add-custom-time-btn');
const customTimeInput = document.querySelector('.custom-time-input');

// Timer Control Buttons
const timerStartBtn = document.querySelector('.time-start-btn');
const timerPauseBtn = document.querySelector('.time-pause-btn');
const timerResumeBtn = document.querySelector('.time-resume-btn');
const timerResetBtn = document.querySelector('.time-reset-btn');
const recommendedTimes = [...document.querySelectorAll('.recommended-times-container button')];

function startTime(mins) {
    let min = Number(mins);
    let sec = 0;

    const id = setInterval(() => {
        if (sec == 0) {
            min--;
            sec = 60;
            currentMin.textContent = min;
            currentSec.textContent = sec;

        }
        sec--;
        currentSec.textContent = sec;
        if (min == -1) {
            clearInterval(id);
            min = 0;
            sec = 0;
            currentMin.textContent = min;
            currentSec.textContent = sec;
        }

    }, 10);
}
addCustomTimeBtn.addEventListener('click', () => {
    currentMin.textContent = customTimeInput.value;
});
recommendedTimes.forEach((time) => {
    time.addEventListener('click', (e) => {
        currentMin.textContent = e.target.id;
    })
});



timerStartBtn.addEventListener('click', () => {
    startTime(currentMin.textContent);
});