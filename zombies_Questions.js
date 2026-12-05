"use strict"

const url = "http://127.0.0.1:5500/";

const question = document.querySelector("#question");
const ans1 = document.querySelector("#ans1");
const ans2 = document.querySelector("#ans2");
const ans3 = document.querySelector("#ans3");
const ans4 = document.querySelector("#ans4");
const submit = document.querySelector("#submit");
const score = document.querySelector("#totalScore");
const congrats = document.querySelector("#congrats");
const ansQs = document.querySelector("#allQuestions");
const playAgain = document.querySelector("#playAgain");

function displayQuestion() {
    ans1.textContent = "";
    ans2.textContent = "";
    ans3.textContent = "";
    ans4.textContent = "";

    fetch(url, )

}

function finishGame() {
    if (questionsAns == 15) {
        
    }
}

document.addEventListener("DOMContentLoaded", () => {

});