setText("label3", "0");
stopSound("assets/WhatsApp-Video-2026-11-04-at-10.49.07.mp3");
setImageURL("image20", "assets/Screenshot-2026-11-04-114501.png");
setNumber("dureation", 0);
setText("label3", "1");
onEvent("button1", "click", function( ) {
  setText("text_area5", 1 + getText("text_area5"));
});
onEvent("button42", "click", function( ) {
  setScreen("consume");
});
onEvent("image76", "click", function( ) {
  setScreen("consume");
});
onEvent("button44", "click", function( ) {
  setScreen("mp4play");
});
onEvent("button49", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button51", "click", function( ) {
  setScreen("mp4play");
});
onEvent("image50", "click", function( ) {
  setScreen("screen5");
});
onEvent("button29", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button41", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button43", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button54", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button55", "click", function( ) {
  setScreen("mp4play");
});
timedLoop(1000, function(time) {
  setText("label30", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("label42", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("timegoble", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("label32", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("label30", (new Date()).toLocaleTimeString());
});
onEvent("button43", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button39", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button39", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button30", "click", function( ) {
  setScreen("mp4play2");
});
timedLoop(1000, function(time) {
  setText("label11", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("label53", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("label47", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("label37", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("timemp4", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("timehomescreen", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("label11", (new Date()).toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("timenexo", new Date().toLocaleTimeString());
});
timedLoop(1000, function(time) {
  setText("timeorome", new Date().toLocaleTimeString());
});
timedLoop(1500, function() {
  if (getNumber("dureation") == 286) {
    setText("label3", "0");
    setNumber("dureation", 0);
  }
});
onEvent("playuniverse", "click", function( ) {
  timedLoop(1000, function() {
    setNumber("dureation", getNumber("label3") + getNumber("dureation"));
  });
  setNumber("label3", 0);
  setNumber("dureation", 0);
  playSound("assets/Untitled.mp3", true);
  showElement("stopuniverse");
});
timedLoop(1000, function() {
  if (getNumber("slider1") == 150) {
    setNumber("slider1", 0);
    setNumber("label67", 0);
  }
});
onEvent("playlyfer", "click", function( ) {
  timedLoop(1000, function() {
    setNumber("slider1", getNumber("label67") + getNumber("slider1"));
  });
  playSound("assets/lyfer-catharsis.mp3", true);
  setNumber("slider1", 0);
  setNumber("label67", 0);
  showElement("stoplyfer");
});
onEvent("STARTCONSUMING", "click", function( ) {
  timedLoop(1000, function() {
    setNumber("slider2", getNumber("label44") + getNumber("slider2"));
  });
  setNumber("slider2", 0);
  setNumber("label44", 0);
  playSound("assets/thatwasalongname.mp3", true);
  showElement("STOPCONSUMING");
});
timedLoop(1000, function() {
  if (getNumber("label44") == 268) {
    playSound("assets/thatwasalongname.mp3", true);
    setNumber("slider2", 0);
    setNumber("label44", 0);
  }
});
onEvent("STOPCONSUMING", "click", function( ) {
  stopTimedLoop();
  setNumber("slider2", 0);
  setNumber("label44", 0);
  stopSound();
  hideElement("STOPCONSUMING");
});
// 
onEvent("startcode", "click", function( ) {
  timedLoop(1000, function() {
    setNumber("slider3", getNumber("label49") + getNumber("slider3"));
  });
  setNumber("slider3", 0);
  setNumber("slider3", 0);
  playSound("assets/dustbinlights.mp3", true);
  showElement("stopcode");
});
timedLoop(1000, function() {
  if (getNumber("label49") == 203) {
    playSound("assets/thatwasalongname.mp3", true);
    setNumber("slider3", 0);
    setNumber("label49", 0);
  }
});
onEvent("stopcode", "click", function( ) {
  stopTimedLoop();
  setNumber("slider3", 0);
  setNumber("label3", 0);
  stopSound();
  hideElement("stopcode");
});
onEvent("image75", "click", function( ) {
  setScreen("dustbin");
});
onEvent("button47", "click", function( ) {
  setScreen("dustbin");
});
// 
onEvent("star2", "click", function( ) {
  timedLoop(1000, function() {
    setNumber("slider4", getNumber("label60") + getNumber("slider4"));
  });
  setNumber("slider4", 0);
  setNumber("label60", 0);
  playSound("assets/ytmp3free.cc_the-weeknd-starboy-ft-daft-punk-official-video-youtubemp3free.org.mp3", true);
  showElement("star1");
});
timedLoop(1000, function() {
  if (getNumber("label60") == 273) {
    playSound("assets/ytmp3free.cc_the-weeknd-starboy-ft-daft-punk-official-video-youtubemp3free.org.mp3", true);
    setNumber("slider4", 0);
    setNumber("label60", 0);
  }
});
onEvent("star2", "click", function( ) {
  stopTimedLoop();
  setNumber("slider4", 0);
  setNumber("label60", 0);
  stopSound();
  hideElement("star1");
});
onEvent("image91", "click", function( ) {
  setScreen("Star");
});
onEvent("button63", "click", function( ) {
  setScreen("Star");
});
//2 way stree
onEvent("button59", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button62", "click", function( ) {
  setScreen("mp4play");
});
onEvent("button60", "click", function( ) {
  setScreen("mp4play");
});
onEvent("button53", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button57", "click", function( ) {
  setScreen("mp4play");
});
onEvent("image51", "click", function( ) {
  setScreen("catharsis");
});
onEvent("button48", "click", function( ) {
  setScreen("catharsis");
});
onEvent("stoplyfer", "click", function( ) {
  stopTimedLoop();
  stopSound();
  hideElement("stoplyfer");
});
onEvent("guessecouny", "click", function( ) {
setScreen ("goble");
});
onEvent("stopuniverse", "click", function( ) {
  stopTimedLoop();
  stopSound();
  hideElement("stopuniverse");
});
onEvent("homeuniverse", "click", function( ) {
  setScreen("homescreen");
});
onEvent("universe", "click", function( ) {
  setScreen("screen5");
});
onEvent("homemp4", "click", function( ) {
  setScreen("homescreen");
});
var str = "https://";
onEvent("search", "click", function( ) {
  open(str + getText("text_input1"));
});
onEvent("homeico2chrome", "click", function( ) {
  setScreen("orome");
});
onEvent("homorome", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button16", "click", function( ) {
  setText("text_area3", "Nexo is still under devlopnment and also this is a blueprint so check this out in the feature final relese where Nexo will be a Multi AI23 platform.");
});
onEvent("Homeico1ai", "click", function( ) {
  setScreen("Nexo-AI");
});
onEvent("homenexo", "click", function( ) {
  setScreen("homescreen");
});
onEvent("homeico5game", "click", function( ) {
  playSound("assets/WhatsApp-Video-2026-11-04-at-10.49.07.mp3", true);
  setScreen("gameassisopenscreen");
  setTimeout(function() {
    setImageURL("image20", "assets/WhatsApp-Video-2026-11-04-at-10.49.07.gif");
    setTimeout(function() {
      stopSound();
      setScreen("gascreen");
      setImageURL("image20", "assets/Screenshot-2026-11-04-114501.png");
    }, 4000);
  }, 1);
});
onEvent("button20", "click", function( ) {
  setScreen("homescreen");
});
onEvent("Homeico3yt", "click", function() {
  open("https://www.youtube.com/");
});
onEvent("homeico4google", "click", function( ) {
  open("https://www.google.com/");
});
onEvent("button21", "click", function( ) {
  setScreen("homescreen");
});
onEvent("homeico6settings", "click", function( ) {
  setScreen("AboutPage");
});
onEvent("mp4player", "click", function( ) {
  setScreen("mp4play");
});
onEvent("next", "click", function( ) {
  setScreen("homepage2");
});
onEvent("slowrads", "click", function( ) {
  open("https://slowroads.io/#O2-akshatt@0");
});
onEvent("button45", "click", function( ) {
  setScreen("homescreen");
});
onEvent("tictaktoc", "click", function( ) {
  setScreen("Start Screen");
});

//gussethecounnycode starts
onEvent("button36", "click", function( ) {
  setScreen("guessthecounysc");
});
onEvent("guessecouny", "click", function( ) {
  setScreen("guessthecounysc");
});
onEvent("gtcl", "click", function( ) {
  setScreen("guessthecounysc");
});
/*
// 1. Load data from the imported dataset
var countryNames = getColumn("Countries and Territories", "Country Name");
var flagImages = getColumn("Countries and Territories", "Flag");

var currentIndex = 0;
var correctCount = 0;
var roundsDone = 0;
var maxRounds = 0;
var lastChoice = "";

// 2. Helper function to update the text labels on gussthecounyps
function updateDisplay() {
  if (maxRounds == "Unlimited") {
    hideElement("roundLabel");
  } else {
    showElement("roundLabel");
    setText("roundLabel", roundsDone + "/" + maxRounds);
  }
  setText("CorrectLabel", "correct=" + correctCount);
}

// 3. Function to load a new random flag
function nextFlag() {
  var validCountries = [];

  for (var i = 0; i < countryNames.length; i++) {
    if (countryNames[i] != "" && flagImages[i] != "") {
      appendItem(validCountries, i);
    }
  }

  currentIndex = validCountries[randomNumber(0, validCountries.length - 1)];

  setProperty("flagImage", "image", flagImages[currentIndex]);
  setProperty("guessInput", "text", "");
  setText("feedbackLabel", "");
  showElement("submitBtn");
}

// 4. Function to start the game on gussthecounyps
function startGame(selectedOption) {
  lastChoice = selectedOption;
  correctCount = 0;
  roundsDone = 0;
  
  if (selectedOption == "Unlimited") {
    maxRounds = "Unlimited";
  } else {
    maxRounds = Number(selectedOption);
  }
  
  setScreen("gussthecounyps");
  showElement("flagImage");
  showElement("guessInput");
  showElement("submitBtn");
  showElement("CorrectLabel");
  setText("feedbackLabel", "");
  
  updateDisplay();
  nextFlag();
}
setProperty("roundsDropdown", "index", 0);
onEvent("roundsDropdown", "change", function() {
  var choice = getText("roundsDropdown");
  if (choice == "Unlimited" || !isNaN(Number(choice))) {
    startGame(choice);
  }
});
onEvent("replayBtn", "click", function() {
  startGame(lastChoice);
});
onEvent("menuBtn", "click", function() {
  setProperty("roundsDropdown", "index", 0);
  setScreen("gussthecounyrs");
});
onEvent("restartBtn", "click", function() {
  setProperty("roundsDropdown", "index", 0);
  setScreen("gussthecounyrs");
});
onEvent("submitBtn", "click", function() {
  var userGuess = getText("guessInput").toLowerCase().trim();
  var correctAnswer = countryNames[currentIndex].toLowerCase();
  
  hideElement("submitBtn");
  roundsDone = roundsDone + 1;
  
  if (userGuess == correctAnswer) {
    correctCount = correctCount + 1;
    setText("feedbackLabel", "Correct!");
    setProperty("flagImage", "image", "assets/CORRECT.png");
  } else {
    setText("feedbackLabel", "Wrong! It was " + countryNames[currentIndex]);
    setProperty("flagImage", "image", "assets/WRONG.png");
  }
  
  updateDisplay();
  
  // Wait 1.5 seconds so the player sees CORRECT.png or WRONG.png
  setTimeout(function() {
    if (maxRounds != "Unlimited" && roundsDone >= maxRounds) {
      setText("finalCorrectLabel", "Correct: " + correctCount);
      setText("finalRoundsLabel", "Questions Done: " + roundsDone);
      setScreen("resultScreen");
    } else {
      nextFlag();
    }
  }, 3500);
});
//guessethecouny ends*/

////tictackonycode starts
//


// ==========================================
// GUESS THE COUNTRY - DROPDOWN VERSION
// ==========================================

// 1. Load country dataset
var countryNames = getColumn("Countries and Territories", "Country Name");
var flagImages = getColumn("Countries and Territories", "Flag");

var currentIndex = 0;
var correctCount = 0;
var roundsDone = 0;
var maxRounds = 0;
var lastChoice = "";

// 2. Create country options
var countryOptions = [];

for (var i = 0; i < countryNames.length; i++) {
  if (countryNames[i] != "" &&
      countryOptions.indexOf(countryNames[i]) == -1) {
    appendItem(countryOptions, countryNames[i]);
  }
}

// Sort country names alphabetically
countryOptions.sort();

// 3. Update game display
function updateDisplay() {
  if (maxRounds == "Unlimited") {
    hideElement("roundLabel");
  } else {
    showElement("roundLabel");
    setText("roundLabel", roundsDone + "/" + maxRounds);
  }

  setText("CorrectLabel", "Correct = " + correctCount);
}

// 4. Generate a random flag
function nextFlag() {
  var validCountries = [];

  for (var i = 0; i < countryNames.length; i++) {
    if (countryNames[i] != "" && flagImages[i] != "") {
      appendItem(validCountries, i);
    }
  }

  currentIndex = validCountries[
    randomNumber(0, validCountries.length - 1)
  ];

  setProperty("flagImage", "image", flagImages[currentIndex]);

  // Reset dropdown to first option
  setProperty("countryDropdown", "options", countryOptions);
  setProperty("countryDropdown", "index", 0);

  setText("feedbackLabel", "");
  showElement("submitBtn");
}

// 5. Start game
function startGame(selectedOption) {
  lastChoice = selectedOption;

  correctCount = 0;
  roundsDone = 0;

  if (selectedOption == "Unlimited") {
    maxRounds = "Unlimited";
  } else {
    maxRounds = Number(selectedOption);
  }

  setScreen("gussthecounyps");

  showElement("flagImage");
  showElement("countryDropdown");
  showElement("submitBtn");
  showElement("CorrectLabel");

  updateDisplay();
  nextFlag();
}

// 6. Select number of rounds
setProperty("roundsDropdown", "index", 0);

onEvent("roundsDropdown", "change", function() {
  var choice = getText("roundsDropdown");

  if (choice == "Unlimited" || !isNaN(Number(choice))) {
    startGame(choice);
  }
});

// 7. Replay
onEvent("replayBtn", "click", function() {
  startGame(lastChoice);
});

// 8. Menu
onEvent("menuBtn", "click", function() {
  setProperty("roundsDropdown", "index", 0);
  setScreen("gussthecounyrs");
});

// 9. Restart
onEvent("restartBtn", "click", function() {
  setProperty("roundsDropdown", "index", 0);
  setScreen("gussthecounyrs");
});

// 10. Submit answer
onEvent("submitBtn", "click", function() {

  var userGuess = getText("countryDropdown").toLowerCase().trim();

  var correctAnswer = countryNames[currentIndex].toLowerCase().trim();

  hideElement("submitBtn");

  roundsDone = roundsDone + 1;

  if (userGuess == correctAnswer) {

    correctCount = correctCount + 1;

    setText("feedbackLabel", "Correct! Well done!");
    setProperty("flagImage", "image", "assets/CORRECT.png");

  } else {

    setText(
      "feedbackLabel",
      "Wrong! The correct answer was " + countryNames[currentIndex]
    );

    setProperty("flagImage", "image", "assets/WRONG.png");
  }

  updateDisplay();

  // Wait before showing the next flag
  setTimeout(function() {

    if (maxRounds != "Unlimited" &&
        roundsDone >= maxRounds) {

      setText("finalCorrectLabel", "Correct: " + correctCount);

      setText(
        "finalRoundsLabel",
        "Questions Done: " + roundsDone
      );

      setScreen("resultScreen");

    } else {

      nextFlag();

    }

  }, 2500);

});

// ==========================================
// END OF GUESS THE COUNTRY
// ==========================================

var player = 1;
var p1 = 0;
var p2 = 0;
var s1 = 0;
var s2 = 0;
var s3 = 0;
var s4 = 0;
var s5 = 0;
var s6 = 0;
var s7 = 0;
var s8 = 0;
var s9 = 0;
onEvent("resetbutton", "click", function() {
  resetboard();
});
onEvent("startbutton", "click", function() {
  setScreen("gamescreen");
});
onEvent("restartbutton", "click", function() {
  setScreen("gamescreen");
});
onEvent("topleft", "click", function() {
  if (player == 1 ) {
    s1 = 1;
    proceed(1);
  } else {
    s1 = 20;
    proceed(1);
  }
});
onEvent("topmiddle", "click", function() {
  if (player == 1 ) {
    s2 = 1;
    proceed(2);
  } else {
    s2 = 20;
    proceed(2);
  }
});
onEvent("topright", "click", function() {
  if (player == 1 ) {
    s3 = 1;
    proceed(3);
  } else {
    s3 = 20;
    proceed(3);
  }
});
onEvent("middleleft", "click", function() {
  if (player == 1 ) {
    s4 = 1;
    proceed(4);
  } else {
    s4 = 20;
    proceed(4);
  }
});
onEvent("middlemiddle", "click", function() {
  if (player == 1 ) {
    s5 = 1;
    proceed(5);
  } else {
    s5 = 20;
    proceed(5);
  }
});
onEvent("middleright", "click", function() {
  if (player == 1 ) {
    s6 = 1;
    proceed(6);
  } else {
    s6 = 20;
    proceed(6);
  }
});
onEvent("bottomleft", "click", function() {
  if (player == 1 ) {
    s7 = 1;
    proceed(7);
  } else {
    s7 = 20;
    proceed(7);
  }
});
onEvent("bottommiddle", "click", function() {
  if (player == 1 ) {
    s8 = 1;
    proceed(8);
  } else {
    s8 = 20;
    proceed(8);
  }
});
onEvent("bottomright", "click", function() {
  if (player == 1 ) {
    s9 = 1;
    proceed(9);
  } else {
    s9 = 20;
    proceed(9);
  }
});
function proceed(h) {
  XandO(h);
  checkforwin();
  changeplayer();
}
function checkforwin() {
  check(s1, s2, s3);
  check(s4, s5, s6);
  check(s7, s8, s9);
  check(s1, s4, s7);
  check(s2, s5, s8);
  check(s3, s6, s9);
  check(s1, s5, s9);
  check(s3, s5, s7);
}
function check(x, y, z) {
  if ((x+y)+z == 3) {
    hideElement("player2backround");
    showElement("label4");
    setText("winlabel", "Player 1 Won!!");
    setScreen("win screen");
    p1++;
    resetboard();
  } else if (((x+y)+z==60)) {
    setText("winlabel", "Player 2 Won!!");
    setScreen("win screen");
    p2++;
    resetboard();
  } else {
    nextturn();
  }
}
function nextturn() {
  if (player == 1) {
    hideElement("label4");
    showElement("player2backround");
    setText("Playerturnlabel", "Player 2's turn");
  } else {
    hideElement("player2backround");
    showElement("label4");
    setText("Playerturnlabel", "Player 1's turn");
  }
}
function resetboard() {
  s1 = 0;
  s2 = 0;
  s3 = 0;
  s4 = 0;
  s5 = 0;
  s6 = 0;
  s7 = 0;
  s8 = 0;
  s9 = 0;
  changeplayer();
  changeplayer();
  hideElement("1");
  hideElement("2");
  hideElement("3");
  hideElement("4");
  hideElement("5");
  hideElement("6");
  hideElement("7");
  hideElement("8");
  hideElement("9");
  hideElement("10");
  hideElement("20");
  hideElement("30");
  hideElement("40");
  hideElement("50");
  hideElement("60");
  hideElement("70");
  hideElement("80");
  hideElement("90");
  setText("Playerturnlabel", "Player " + player + "'s turn");
  setText("player1label", "Player 1: " + p1);
  setText("player2label", "Player 2: " + p2);
  hideElement("player2backround");
  showElement("label4");
}
function changeplayer() {
  if (player == 1) {
    player = 2;
  } else {
    player = 1;
  }
}
function XandO(g) {
  if (player == 1) {
    showElement(g);
  } else {
    showElement(g + "0");
  }
}
onEvent("button22", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button23", "click", function( ) {
   setScreen("homescreen");
});
onEvent("button28", "click", function( ) {
   setScreen("homescreen");
});
//tictackonycode ends

//Gameassisonycode starts
onEvent("gahomescreen", "click", function( ) {
	console.log("gahomescreen clicked!");
	setScreen("homescreen");
});
onEvent("image22", "click", function( ) {
  setScreen("tikitock");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image23", "click", function( ) {
  setScreen("guessethecoune");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image26", "click", function( ) {
  setScreen("slowasaturtleroads");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image30", "click", function( ) {
  setScreen("gascreen");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image32", "click", function( ) {
  setScreen("guessethecoune");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image34", "click", function( ) {
  setScreen("slowasaturtleroads");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image40", "click", function( ) {
  setScreen("gascreen");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image41", "click", function( ) {
  setScreen("tikitock");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image44", "click", function( ) {
  setScreen("slowasaturtleroads");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image24", "click", function( ) {
  setScreen("gascreen");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image35", "click", function( ) {
  setScreen("tikitock");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("image36", "click", function( ) {
  setScreen("guessethecoune");
  playSound("assets/category_app/app_button_5.mp3", false);
});
onEvent("button24", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button32", "click", function( ) {
  setScreen("homescreen");
});
onEvent("button11", "click", function( ) {
  setScreen("homescreen");
});
onEvent("launchtic", "click", function( ) {
  setScreen("Start Screen");
});
onEvent("Ltic", "click", function( ) {
  setScreen("Start Screen");
});
onEvent("button17", "click", function( ) {
  open("https://slowroads.io/#O2-akshatt@0");
});
onEvent("srb", "click", function( ) {
  open("https://slowroads.io/#O2-akshatt@0");
});
onEvent("button47", "click", function( ) {
	console.log("button47 clicked!");
});
onEvent("startbtn", "click", function( ) {
	console.log("startbtn clicked!");
	setScreen("gussthecounyrs");
});
onEvent("text_area3", "change", function( ) {
	console.log("text_area3 entered text: " + getText("text_area3"));
});
// 

const WORKER_URL =
  "https://nexo-github-bridge.akshat-makes.workers.dev/";

const GITHUB_API =
  "https://api.github.com/repos/jczbczvzv2-ship-it/reimagined-nexo";

const WORKFLOW = "Nexo%20AI.yml";

document.addEventListener("DOMContentLoaded", () => {
  const askButton = document.getElementById("askButton");
  const modelDropdown = document.getElementById("modelDropdown");
  const promptInput = document.getElementById("promptInput");
  const responseLabel = document.getElementById("responseLabel");

  if (!askButton || !modelDropdown || !promptInput || !responseLabel) {
    console.error("Nexo: One or more HTML element IDs are missing.");
    return;
  }

  function showMessage(message) {
    responseLabel.textContent = message;
  }

  function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function getWorkflowRuns() {
    const response = await fetch(
      `${GITHUB_API}/actions/workflows/${WORKFLOW}/runs?branch=main&event=workflow_dispatch&per_page=5`,
      {
        cache: "no-store",
        headers: {
          "Accept": "application/vnd.github+json"
        }
      }
    );

    if (!response.ok) {
      throw new Error("Could not check GitHub Actions: " + response.status);
    }

    const data = await response.json();
    return data.workflow_runs || [];
  }

  async function waitForAIResponse(previousRunId) {
    for (let attempt = 0; attempt < 60; attempt++) {
      showMessage("Nexo is generating your response...");

      const runs = await getWorkflowRuns();

      const newRun = runs.find(run =>
        run.id !== previousRunId &&
        run.event === "workflow_dispatch" &&
        run.head_branch === "main"
      );

      if (newRun) {
        if (newRun.status === "completed") {
          if (newRun.conclusion !== "success") {
            throw new Error(
              "GitHub Actions failed: " + newRun.conclusion
            );
          }

          return getAIResponse();
        }

        showMessage("Nexo is working... Please wait.");
      }

      await wait(5000);
    }

    throw new Error("Nexo took too long. Please try again.");
  }

  async function getAIResponse() {
    const response = await fetch(
      `${GITHUB_API}/contents/response.txt?ref=main`,
      {
        cache: "no-store",
        headers: {
          "Accept": "application/vnd.github+json"
        }
      }
    );

    if (!response.ok) {
      throw new Error("Could not retrieve response.txt: " + response.status);
    }

    const file = await response.json();
    const binary = atob(file.content.replace(/\s/g, ""));
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));

    return new TextDecoder().decode(bytes);
  }

  askButton.addEventListener("click", async () => {
    const model = modelDropdown.value;
    const prompt = promptInput.value.trim();

    if (!prompt) {
      showMessage("Please enter a prompt.");
      return;
    }

    askButton.disabled = true;

    try {
      showMessage("Preparing your request...");

      // Remember the latest workflow before sending a new request.
      const previousRuns = await getWorkflowRuns();
      const previousRunId = previousRuns.length
        ? previousRuns[0].id
        : null;

      // Send the prompt to your Cloudflare Worker.
      const params = new URLSearchParams({
        model: model,
        prompt: prompt
      });

      const dispatchResponse = await fetch(
        WORKER_URL + "?" + params.toString()
      );

      if (!dispatchResponse.ok) {
        throw new Error("Worker error: " + dispatchResponse.status);
      }

      const dispatchData = await dispatchResponse.json();

      if (!dispatchData.success) {
        throw new Error(dispatchData.error || "Request was not accepted.");
      }

      showMessage("Request sent! Waiting for AI...");

      // Wait for GitHub Actions and retrieve its response.
      const answer = await waitForAIResponse(previousRunId);

      showMessage(answer);

    } catch (error) {
      showMessage("Nexo error:\n" + error.message);
      console.error(error);

    } finally {
      askButton.disabled = false;
    }
  });
});
