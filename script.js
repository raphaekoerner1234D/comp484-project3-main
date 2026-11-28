const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
/*const originText = document.querySelector("#origin-text p").innerHTML;*/
// created a new origin text but i used let for updating of ms tring values
let originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");
// take the highscore id for the entries later
const threeScores = document.querySelector("#highscore");
// take the wpmMetric id for the entries later
const wordsPerMinute = document.querySelector("#wpmMetric");
// takes the misMatch id for the counter
const mistakes = document.querySelector("#misMatch");

// variables for time
let time = [0,0,0];
// time interval undefined
let interval;
// variable for mistakes
let missCounter = 0;

// paragraph variables for random paragraphs
let paragraphOne = "Hello";
let paragraphTwo = "bye";
let paragraphThree = "cool";
let paragraphFour = "java";
let paragraphFive = "python";
// created an array for my paragraphs
let randomText = [paragraphOne, paragraphTwo, paragraphThree, paragraphFour, paragraphFive];
// function for picking a random paragraph
function randomTextGenerator() {
    // used math floor for whole integer values
    // used math random for picking a random value between 0 and 4 
    // the random value is within my array length
    let randomParagraphNumber = Math.floor(Math.random() * randomText.length);
    // my origin text get a new paragraph by random number
    originText = randomText[randomParagraphNumber];  
    // it changes the string html paragraph on the site for a new test
    document.querySelector("#origin-text p").innerHTML = originText;
}
// function for calculating the metric for words per minute
function calculateWPM() {
    // variables for calculating
    // get the originText and time values for the metric
    let wordLength = originText.length;
    let secondsLength = time[0] + time[1] + time[2] / 100;
    // math solution for calculating the metric
    metricCalculation = (wordLength / 5) / (secondsLength / 60);
    // show it on the site
    wordsPerMinute.innerHTML = "WPM: " + metricCalculation + " ";
}
// function for mistakes
function misMatching() {
    // counter plus 1 for each mistake
    missCounter = missCounter + 1;
    // show it on site
    mistakes.innerHTML = "Counter: " + missCounter + " ";
}

// Add leading zero to numbers 9 or below (purely for aesthetics):
function leadingZero(time) {
    // if below or equal to 9 then return the leading 0 as a string plus the time
    if (time <= 9) {
        return "0" + time;
    } else {
        return time;
    }
}


// Run a standard minute/second/hundredths timer:
function runTime() {
    // time values plus 1 when they fulfil the conditions
    // for each time value in the time array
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
    if (typedText.length == 0){
        testWrapper.style.borderColor = "grey";
        // if length is not empty then start timer function
    }else {
        startTimer();
        // if typedtext equals origintext then clear interval and show green borders
        if (typedText == originText) {
            clearInterval(interval);
            testWrapper.style.borderColor = "green";
            saveScore();
            // execute the metric function
            calculateWPM();
            // if your typedtext starts correctly and matches with the origintext then show blue colors 
            // if not show red color
            // it changes our css border color style
        }else if (originText.startsWith(typedText)) {
            testWrapper.style.borderColor = "blue";
        }else {
            testWrapper.style.borderColor = "red";
            misMatching();
        }
    }
}


// Start the timer:
function startTimer() {
    // interval is undefined it means this function repeats itself 10 ms by 10 ms
    if (interval == undefined) {
        interval = setInterval(runTime, 10);
    }
}


// Reset everything:
function resetEverything() {
    // clear the current interval 
    clearInterval(interval);
    // reset the metric funtion to 0 
    wordsPerMinute.innerHTML = "WPM: " + "00 ";
    // reset counter 
    missCounter = 0;
    mistakes.innerHTML = "Counter: " + missCounter + " ";
    // set null for interval and reset the current time to 00
    interval = undefined;
    time = [0,0,0];
    // set 00 as a string for the timer 
    theTimer.innerHTML = "00:00:00";
    // change the value of test area to "" and change the border color to grey if you want to restart again
    testArea.value = "";
    testWrapper.style.borderColor = "grey";
}
// function for saving new scores
function saveScore() {
    // math solution for ranked identification 
    // if one score is higher than the other one
    let currentScore = time[0] + time[1] + time[2] / 100;
    // variables created and assigned with the values in the localstorage 
    // we get the value that is stored in our interval 
    let scoreOne = localStorage.getItem("scoreOne");
    let scoreTwo = localStorage.getItem("scoreTwo");
    let scoreThree = localStorage.getItem("scoreThree");
    // if one of these conditions have been fulfiled 
    // then the higher score falls to the next place 
    // if current score is higher than scoreone then scoreone falls to the place below
    if (currentScore < scoreOne || scoreOne == null) {
        localStorage.setItem("scoreOne", currentScore);
        localStorage.setItem("scoreTwo", scoreOne);
        localStorage.setItem("scoreThree", scoreTwo);
    } else if (currentScore < scoreTwo || scoreTwo == null) {
        localStorage.setItem("scoreTwo", currentScore);
        localStorage.setItem("scoreThree", scoreTwo);
    } else if (currentScore < scoreThree || scoreThree == null) {
        localStorage.setItem("scoreThree", currentScore);
    }
    // show current scores with updated values
    displayScore();
}
// displays the current score places (top 3)
function displayScore() {
    // created an empty string for the latest entries 
    threeScores.innerHTML = "";
    // variables created and assigned with the values in the localstorage 
    // we get the value that is stored in our interval
    let scoreOne = localStorage.getItem("scoreOne");
    let scoreTwo = localStorage.getItem("scoreTwo");
    let scoreThree = localStorage.getItem("scoreThree");
    // if else conditions 
    // if the scores are not null then show it on the side in one string 
    if (scoreOne != null) {
        threeScores.innerHTML = threeScores.innerHTML + "1. " + scoreOne + " Seconds" + "<br>";
    } 
    if (scoreTwo != null) {
        threeScores.innerHTML = threeScores.innerHTML + "2. " + scoreTwo + " Seconds" + "<br>";
    } 
    if ( scoreThree != null) {
        threeScores.innerHTML = threeScores.innerHTML + "3. " + scoreThree + " Seconds" + "";
    }
}
// it executes this function after the site has been loaded
randomTextGenerator();
// Event listeners for keyboard input and the reset button:
// trigger "input" and "click" events to execute these functions
// typing event and button event
testArea.addEventListener("input", matchText);
resetButton.addEventListener("click", resetEverything);
// an listener for the button after the button has been clicked the random text generator changes the string value
resetButton.addEventListener("click", randomTextGenerator);
// display the current score the current values the whole time
displayScore();
