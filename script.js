const numGuessGameEl = document.querySelector(".number-guessing-game");
const inputBox = document.getElementById("input-number");
const guessBtn = document.getElementById("guess-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const changeEl = document.getElementById("change");
let ranNum;
let score = 0;
let change = 7;

function randomNum() {
    ranNum = Math.floor(Math.random() * 100);
    return ranNum;
}

function checkGuess(number) {
    if (number < ranNum && change > 0) {
        alert("Terlalu Rendah!");
        change--;
        changeEl.textContent = `Kesempatan : ${change}`;
        inputBox.focus();

        if (change === 0) {
            ranNum = randomNum();
            alert("Kesempatanmu sudah habis dan kamu KALAH!");
            change = 7;
            changeEl.textContent = `Kesempatan : ${change}`;
        }
    } else if (number > ranNum && change > 0) {
        alert("Terlalu Tinggi!");
        change--;
        changeEl.textContent = `Kesempatan : ${change}`;
        inputBox.focus();

        if (change === 0) {
            ranNum = randomNum();
            alert("Kesempatanmu sudah habis dan kamu KALAH!");
            change = 7;
            changeEl.textContent = `Kesempatan : ${change}`;
        }
    } else if (number == ranNum) {
        alert(`Tebakan = ${ranNum}, Tebakanmu Benar! dan kamu MENANG!`);
        ranNum = undefined;
        score++;
        change = 7;
        scoreEl.textContent = `Skor : ${score}`;
        scoreEl.classList.add("bump");
        setTimeout(scoreEl.classList.remove("bump"),200);
        changeEl.textContent = `Kesempatan : ${change}`;
        saveData();
    }
}

function handleClick(number) {
    if (ranNum == "" || isNaN(ranNum)) {
        ranNum = randomNum();
    }
    checkGuess(number);
}

guessBtn.addEventListener("click", () => {
    if (inputBox.value.trim() === "") {
        alert("Input tidak boleh kosong ya!");
        return;
    }
    handleClick(inputBox.value);
    inputBox.value = "";
});

function saveData() {
    localStorage.setItem("scoreEl", scoreEl.textContent);
    localStorage.setItem("score", score);
}

function getData() {
    if (localStorage.getItem("scoreEl") && localStorage.getItem("score")) {
        scoreEl.textContent = localStorage.getItem("scoreEl");
        score = localStorage.getItem("score");
    }
}
getData();
