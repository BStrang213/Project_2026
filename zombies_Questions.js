"use strict"

const url = "http://127.0.0.1:5500/questions";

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

function getRandomQuestion() {
    const questionChoice = Math.floor(Math.random() * 15) + 1;
    return fetch(url, {"id" : questionChoice})
}

function displayQuestion(questions) {
    ans1.textContent = "";
    ans2.textContent = "";
    ans3.textContent = "";
    ans4.textContent = "";
    const id = getRandomQuestion();
    question = id.question;
    ans1.textContent = id.wrong1;
    ans2.textContent = id.wrong2;
    ans3.textContent = id.wrong3;
    ans4.textContent = id.correct;
}   

document.addEventListener("DOMContentLoaded", async() => {
    const response = await fetch(url);
    const json = await response.json();
    displayQuestion(json);

    const totalCorrect = 0;
    const totalQuestions = 0;

    getElementById("submit").addEventListener("click", async() => {
        for (let i = 0; i < questionsAsked.lenght; i++) {
            if (question == true) {
                totalCorrect += 1;
                totalQuestions += 1;
            } else {
                totalQuestions += 1;
            }
    }
    })
    score.textContent = `You have ${totalCorrect} out of ${totalQuestions} totaling __%!!`
});