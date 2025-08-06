// Simplified StopWatch JavaScript - Guaranteed Working Version
console.log("Script loading...");

// Wait for DOM to be ready
document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM ready, initializing stopwatch...");
    
    const btn1 = document.querySelector("#b1");
    const btn2 = document.querySelector("#b2");
    const hour = document.getElementById("hour");
    const min = document.getElementById("min");
    const sec = document.getElementById("sec");
    const msec = document.getElementById("msec");
    const list = document.querySelector(".list");
    const lapCount = document.querySelector(".lap-count");
    const emptyState = document.querySelector(".empty-state");

    let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
    let timerId = null;
    let isRunning = false;
    let lapCounter = 0;

    console.log("Elements:", { btn1, btn2, hour, min, sec, msec });

    function updateDisplay() {
        if (hour) hour.textContent = (hours < 10 ? "0" : "") + hours;
        if (min) min.textContent = (minutes < 10 ? "0" : "") + minutes;
        if (sec) sec.textContent = (seconds < 10 ? "0" : "") + seconds;
        if (msec) msec.textContent = (milliseconds < 10 ? "0" : "") + milliseconds;
        
        console.log(`Time: ${hours}:${minutes}:${seconds}:${milliseconds}`);
    }

    function updateTimer() {
        milliseconds++;
        if (milliseconds >= 100) {
            milliseconds = 0;
            seconds++;
        }
        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }
        if (minutes >= 60) {
            minutes = 0;
            hours++;
        }
        
        updateDisplay();
        
        if (isRunning) {
            timerId = setTimeout(updateTimer, 10);
        }
    }

    function startTimer() {
        console.log("Starting timer");
        isRunning = true;
        updateTimer();
    }

    function stopTimer() {
        console.log("Stopping timer");
        isRunning = false;
        if (timerId) {
            clearTimeout(timerId);
            timerId = null;
        }
    }

    function resetTimer() {
        console.log("Resetting timer");
        stopTimer();
        hours = minutes = seconds = milliseconds = 0;
        lapCounter = 0;
        updateDisplay();
        if (list) list.innerHTML = "";
        updateLapCount();
        showEmptyState();
    }

    function addLap() {
        if (!isRunning) return;
        
        lapCounter++;
        const lapTime = `${(hours < 10 ? "0" : "") + hours}:${(minutes < 10 ? "0" : "") + minutes}:${(seconds < 10 ? "0" : "") + seconds}:${(milliseconds < 10 ? "0" : "") + milliseconds}`;
        
        if (list) {
            const li = document.createElement("li");
            li.className = "lists";
            li.innerHTML = `
                <span>${lapTime}</span>
                <small style="background: transparent; opacity: 0.7;">Lap ${lapCounter}</small>
            `;
            list.insertBefore(li, list.firstChild);
        }
        
        hideEmptyState();
        updateLapCount();
    }

    function updateLapCount() {
        if (lapCount) {
            lapCount.textContent = `${lapCounter} Lap${lapCounter !== 1 ? 's' : ''}`;
        }
    }

    function showEmptyState() {
        if (emptyState && lapCounter === 0) {
            emptyState.style.display = "flex";
        }
    }

    function hideEmptyState() {
        if (emptyState) {
            emptyState.style.display = "none";
        }
    }

    // Button event listeners
    if (btn2) {
        btn2.addEventListener("click", function() {
            console.log("Start/Stop button clicked, isRunning:", isRunning);
            
            const startSpan = btn2.querySelector("span");
            const startIcon = btn2.querySelector("i");
            const lapSpan = btn1 ? btn1.querySelector("span") : null;
            const lapIcon = btn1 ? btn1.querySelector("i") : null;
            
            if (!isRunning) {
                // Start
                if (startSpan) startSpan.textContent = "Stop";
                if (startIcon) startIcon.className = "fas fa-pause";
                if (lapSpan) lapSpan.textContent = "Lap";
                if (lapIcon) lapIcon.className = "fas fa-flag";
                btn2.style.background = "linear-gradient(145deg, rgba(244, 67, 54, 0.3), rgba(211, 47, 47, 0.2))";
                startTimer();
            } else {
                // Stop
                if (startSpan) startSpan.textContent = "Start";
                if (startIcon) startIcon.className = "fas fa-play";
                if (lapSpan) lapSpan.textContent = "Reset";
                if (lapIcon) lapIcon.className = "fas fa-refresh";
                btn2.style.background = "linear-gradient(145deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))";
                stopTimer();
            }
        });
    }

    if (btn1) {
        btn1.addEventListener("click", function() {
            console.log("Lap/Reset button clicked");
            
            const lapSpan = btn1.querySelector("span");
            const currentText = lapSpan ? lapSpan.textContent : "";
            
            if (currentText === "Reset") {
                // Reset
                resetTimer();
                
                const startSpan = btn2 ? btn2.querySelector("span") : null;
                const startIcon = btn2 ? btn2.querySelector("i") : null;
                const lapIcon = btn1.querySelector("i");
                
                if (lapSpan) lapSpan.textContent = "Lap";
                if (lapIcon) lapIcon.className = "fas fa-flag";
                if (startSpan) startSpan.textContent = "Start";
                if (startIcon) startIcon.className = "fas fa-play";
                if (btn2) btn2.style.background = "linear-gradient(145deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))";
            } else if (isRunning) {
                // Lap
                addLap();
            } else {
                alert("Please start the timer first!");
            }
        });
    }

    // Keyboard shortcuts
    document.addEventListener("keydown", function(event) {
        if (event.code === "Space") {
            event.preventDefault();
            if (btn2) btn2.click();
        } else if (event.code === "KeyL" && isRunning) {
            event.preventDefault();
            if (btn1) btn1.click();
        } else if (event.code === "KeyR" && !isRunning) {
            event.preventDefault();
            if (btn1) btn1.click();
        }
    });

    // Initialize
    updateDisplay();
    updateLapCount();
    showEmptyState();
    
    console.log("Stopwatch initialized successfully!");
});
