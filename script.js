let score = 0;
let answeredQuestions = {};

function checkAnswer(answer, questionNumber, btn) {
    let result = document.getElementById("result");

    // Prevent re-answering the same question
    if (answeredQuestions[questionNumber]) {
        result.innerText = "You already answered Q" + questionNumber + "!";
        return;
    }

    answeredQuestions[questionNumber] = true;

    const isCorrect =
        (questionNumber === 1 && answer === "Delhi") ||
        (questionNumber === 2 && answer === "Mars") ||
        (questionNumber === 3 && answer === "30") ||
        (questionNumber === 4 && answer === "HTML");

    if (isCorrect) {
        score++;
        result.innerText = "Correct Answer!";
        result.style.color = "#16a34a";
        btn.style.backgroundColor = "#16a34a";
    } else {
        result.innerText = "Wrong Answer!";
        result.style.color = "#dc2626";
        btn.style.backgroundColor = "#dc2626";
    }
}

function submitQuiz() {
    alert("Quiz Submitted! Your final score is " + score + " out of 4.");
}