let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCount = 0;

function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);
    
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    const formattedMs = String(ms).padStart(2, '0');
    
    return `${formattedMinutes}:${formattedSeconds}.${formattedMs}`;
}

function updateDisplay() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    document.getElementById('display').textContent = formatTime(elapsedTime);
}

function toggleStartPause() {
    const startPauseBtn = document.getElementById('startPauseBtn');
    const lapBtn = document.getElementById('lapBtn');
    
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);
        startPauseBtn.textContent = 'Pause';
        lapBtn.disabled = false;
        isRunning = true;
    } else {
        clearInterval(timerInterval);
        startPauseBtn.textContent = 'Resume';
        isRunning = false;
    }
}

function resetStopwatch() {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    lapCount = 0;
    
    document.getElementById('display').textContent = '00:00:00.00';
    document.getElementById('startPauseBtn').textContent = 'Start';
    document.getElementById('lapBtn').disabled = true;
    document.getElementById('lapsList').innerHTML = '<div class="no-laps">No lap times recorded yet</div>';
}

function recordLap() {
    if (!isRunning) return;
    
    lapCount++;
    const lapsList = document.getElementById('lapsList');
    
    if (lapCount === 1) {
        lapsList.innerHTML = '';
    }
    
    const lapItem = document.createElement('div');
    lapItem.className = 'lap-item';
    lapItem.innerHTML = `
        <span class="lap-number">Lap ${lapCount}</span>
        <span class="lap-time">${formatTime(elapsedTime)}</span>
    `;
    
    lapsList.appendChild(lapItem);
    
    const lapBtn = document.getElementById('lapBtn');
    lapBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        lapBtn.style.transform = 'scale(1)';
    }, 100);
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        toggleStartPause();
    } else if (e.code === 'KeyR') {
        resetStopwatch();
    } else if (e.code === 'KeyL' && isRunning) {
        recordLap();
    }
});

document.addEventListener('visibilitychange', () => {
    if (document.hidden && isRunning) {
        clearInterval(timerInterval);
    } else if (!document.hidden && isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);
    }
});
