const adviceNum = document.getElementById("advice-number")
const adviceText = document.getElementById("advice-text")
const dice = document.getElementById("new-advice-button")


window.onload = showQuote


dice.addEventListener("click", showQuote)

function showQuote() {
    fetch("https://api.adviceslip.com/advice")
    .then (response => response.json())
    .then ((data) => data.slip)
    .then ((data) => {
        adviceNum.textContent = data.id
        adviceText.textContent = data.advice
    })
    .catch((error) => {
        displayError("An error occurred. Please try again later.")
    })
}