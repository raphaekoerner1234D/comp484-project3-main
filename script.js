const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");

// variables for time
let time = [0,0,0];
// time interval undefined
let interval;

// Add leading zero to numbers 9 or below (purely for aesthetics):
function leadingZero(time) {
    // if below or equal 9 then return the leading 0 as a string plus the time
    if (time <= 9) {
        return "0" + time;
    } else {
        return time;
    }
}


// Run a standard minute/second/hundredths timer:
function runTime() {
    // time values plus 1 when they fulfil the conditions
    // for each time value of time array
    time[2] = time[2] + 1;

    if (time[2] >= 100) {
        time[2] = 0;
        time[1] = time[1] + 1;
    }

    if (time[1] >= 60) {
        time[1] = 0;
        time[0] = time[0] + 1;
    }

    theTimer.innerHTML = leadingZero(time[0]) + ":" + leadingZero(time[1]) + ":" + leadingZero(time[2]);
}


// Match the text entered with the provided text on the page:
function matchText() {
    let typedText = testArea.value;
    // if length is empty then show grey borders
    if (typedText.length === 0){
        testWrapper.style.borderColor = "grey";
        // if length is not empty then start timer function
    }else {
        startTimer();
        // if typedtext equals origintext then clear interval and show green borders
        if (typedText === originText) {
            clearInterval(interval);
            testWrapper.style.borderColor = "green";
            // if your typedtext starts correctly and matches with the origintext then show blue colors 
            // if not show red color
            // it changes our css border color style
        }else if (originText.startsWith(typedText)) {
            testWrapper.style.borderColor = "blue";
        }else {
            testWrapper.style.borderColor = "red";
        }
    }
}


// Start the timer:
function startTimer() {
    // interval is undefined it means this function repeats itself 10 ms by 10 ms
    if (!interval) {
        interval = setInterval(runTime, 10);
    }
}


// Reset everything:
function resetEverything() {
    // clear the current interval 
    clearInterval(interval);
    // set null for interval and reset the current time to 00
    interval = null;
    time = [0,0,0];
    // set 00 as a string for the timer 
    theTimer.innerHTML = "00:00:00";
    // change the value of test area to "" and change the border color to grey if you want to restart again
    testArea.value = "";
    testWrapper.style.borderColor = "grey";
}


// Event listeners for keyboard input and the reset button:
// trigger "input" and "click" events to execute these functions
// typing event and button event
testArea.addEventListener("input", matchText);
resetButton.addEventListener("click", resetEverything);
