var words = [

    // Video Games
    { word: "MINECRAFT", hint: "A sandbox game made of blocks" },
    { word: "FORTNITE", hint: "A battle royale game with building mechanics" },
    { word: "ROBLOX", hint: "A platform where users create and play games" },
    { word: "TERRARIA", hint: "A 2D sandbox adventure game" },
    { word: "VALORANT", hint: "A tactical 5v5 shooter by Riot Games" },
    { word: "OVERWATCH", hint: "A team-based hero shooter" },
    { word: "LEAGUEOFLEGENDS", hint: "One of the world's biggest MOBA games" },
    { word: "ROCKETLEAGUE", hint: "Cars play soccer in this game" },
    { word: "SUBNAUTICA", hint: "An underwater survival game" },
    { word: "GEOMETRYDASH", hint: "A rhythm platformer with a jumping cube" },

    // Sporting Events
    { word: "OLYMPICS", hint: "The world's biggest multi-sport event" },
    { word: "WORLDCUP", hint: "The biggest tournament in international football" },
    { word: "WIMBLEDON", hint: "The oldest Grand Slam tennis tournament" },
    { word: "SUPERBOWL", hint: "The championship game of the NFL" },
    { word: "IPL", hint: "India's most popular T20 cricket league" },
    { word: "CHAMPIONSLEAGUE", hint: "Europe's top club football competition" },
    { word: "FORMULAONE", hint: "The highest class of international auto racing" },
    { word: "ASHES", hint: "A famous cricket series between England and Australia" },
    { word: "USOPEN", hint: "A Grand Slam tennis tournament in New York" },
    { word: "TOURDEFRANCE", hint: "The world's most famous cycling race" },

    // Superheroes
    { word: "SPIDERMAN", hint: "The friendly neighborhood superhero" },
    { word: "BATMAN", hint: "The Dark Knight of Gotham" },
    { word: "SUPERMAN", hint: "The Man of Steel" },
    { word: "IRONMAN", hint: "A billionaire in powered armor" },
    { word: "THOR", hint: "The Norse God of Thunder" },
    { word: "HULK", hint: "A giant green superhero" },
    { word: "WONDERWOMAN", hint: "Amazonian warrior princess" },
    { word: "FLASH", hint: "The fastest superhero alive" },
    { word: "BLACKPANTHER", hint: "The king of Wakanda" },
    { word: "DOCTORSTRANGE", hint: "Master of the Mystic Arts" },

    // Movies
    { word: "AVATAR", hint: "The highest-grossing movie for many years" },
    { word: "TITANIC", hint: "A famous film about a sinking ship" },
    { word: "INTERSTELLAR", hint: "Christopher Nolan's epic space film" },
    { word: "INCEPTION", hint: "A movie about dreams within dreams" },
    { word: "JURASSICPARK", hint: "Dinosaurs are brought back to life" },
    { word: "FROZEN", hint: "Disney movie featuring Elsa" },
    { word: "MOANA", hint: "Disney movie about sailing across the ocean" },
    { word: "COCO", hint: "Pixar film inspired by the Day of the Dead" },
    { word: "ENDGAME", hint: "The climax of Marvel's Infinity Saga" },
    { word: "TOPGUN", hint: "A movie about elite fighter pilots" },

    // Famous Landmarks
    { word: "EIFFELTOWER", hint: "The symbol of Paris" },
    { word: "TAJMAHAL", hint: "A white marble monument in India" },
    { word: "PYRAMIDSOFGIZA", hint: "Ancient wonders in Egypt" },
    { word: "GREATWALL", hint: "A massive historic wall in China" },
    { word: "BIGBEN", hint: "The famous clock tower in London" },
    { word: "STATUEOFLIBERTY", hint: "A gift from France to the USA" },
    { word: "COLOSSEUM", hint: "Ancient Roman amphitheater" },
    { word: "BURJKHALIFA", hint: "The tallest building in the world" },

    // Space Missions
    { word: "APOLLOELEVEN", hint: "First mission to land humans on the Moon" },
    { word: "CHANDRAYAAN", hint: "India's lunar exploration mission" },
    { word: "MANGALYAAN", hint: "India's Mars Orbiter Mission" },
    { word: "VOYAGER", hint: "Space probes exploring beyond the Solar System" },
    { word: "ARTEMIS", hint: "NASA's mission to return humans to the Moon" }

];

var selected = words[Math.floor(Math.random() * words.length)];

var word = selected.word;
var hint = selected.hint;

var guessedWord = [];
var wrong = 0;
var maxWrong = 6;

for (let i = 0; i < word.length; i++) {
    guessedWord.push("_");
}

function updateDisplay() {
    document.getElementById("wordDisplay").textContent = guessedWord.join(" ");
    document.getElementById("wrongCount").textContent = wrong;
}

function showHint() {
    document.getElementById("hintLabel").textContent = "Hint: " + hint;
    document.getElementById("hintBtn").disabled = true;
}

function restartGame() {
    location.reload();
}

function checkAnswer() {

    var input = document.getElementById("letterInput");
    var letter = input.value.toUpperCase();

    if (letter == "") {
        document.getElementById("message").textContent = "Enter a letter.";
        return;
    }

    var matched = false;

    for (let i = 0; i < word.length; i++) {
        if (word[i] == letter) {
            guessedWord[i] = letter;
            matched = true;
        }
    }

    if (matched) {
        document.getElementById("message").textContent = "Correct!";
    } else {
        wrong++;
        document.getElementById("message").textContent = "Wrong!";
        document.getElementById("myImage").src =
            "costume" + (2 + wrong) + ".svg";
    }

    input.value = "";
    updateDisplay();

    if (!guessedWord.includes("_")) {
        document.getElementById("message").textContent = "🎉 You Win!";
        document.getElementById("checkBtn").disabled = true;
        document.getElementById("letterInput").disabled = true;
    }

    if (wrong >= maxWrong) {
        document.getElementById("message").textContent =
            "💀 You Lose! The word was " + word;
        document.getElementById("checkBtn").disabled = true;
        document.getElementById("letterInput").disabled = true;
    }
}

document.getElementById("checkBtn").onclick = checkAnswer;
document.getElementById("hintBtn").onclick = showHint;
document.getElementById("resetBtn").onclick = restartGame;

updateDisplay();