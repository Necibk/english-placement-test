
let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);

const questionContainer = document.getElementById("questions-container");
const nextBtn = document.getElementById("nextBtn");
const previousBtn = document.getElementById("previousBtn");

const sectionTitle = document.getElementById("section-title");

const readingArea =
    document.getElementById("reading-area");

const audioArea =
    document.getElementById("audio-area");

const startScreen = document.getElementById("start-screen");
const testContainer = document.getElementById("test-container");
const resultsScreen = document.getElementById("results-screen");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const progressFill = document.getElementById("progress-fill");

const finalScore = document.getElementById("final-score");
const englishLevel = document.getElementById("english-level");
const feedback = document.getElementById("feedback");

const timerElement = document.getElementById("time");


let timeLeft = 40 * 60;
let timer;

testContainer.style.display = "none";
resultsScreen.style.display = "none";


startBtn.addEventListener("click", () => {

    const studentName = document.getElementById("studentName").value.trim();

    if(studentName === ""){
        alert("Please enter your name.");
        return;
    }

    startScreen.style.display = "none";
    testContainer.style.display = "block";

    showQuestion();
    startTimer();
});


function showQuestion(){

    const q = questions[currentQuestion];

    readingArea.style.display = "none";
    audioArea.style.display = "none";

    if(q.section === "Reading"){
    readingArea.style.display = "block";

     document.querySelector(".reading-box p").textContent =
        q.readingText;
}

    if(q.section === "Listening"){
    audioArea.style.display = "block";
}

    sectionTitle.textContent = q.section;

    let html = `
        <div class="question-card">
            <h3>Question ${q.id}</h3>
            <p>${q.question}</p>
            <div class="answers">
    `;

    q.options.forEach((option, index) => {

        const checked =
            userAnswers[currentQuestion] === index
                ? "checked"
                : "";

        html += `
            <label>
                <input
                    type="radio"
                    name="answer"
                    value="${index}"
                    ${checked}
                >
                ${option}
            </label>
        `;
    });

    html += `
            </div>
        </div>
    `;

    questionContainer.innerHTML = html;

    updateProgress();

    previousBtn.disabled = currentQuestion === 0;

    if(currentQuestion === questions.length - 1){
        nextBtn.textContent = "Finish";
    } else {
        nextBtn.textContent = "Next";
    }

    addAnswerEvents();
}


function addAnswerEvents(){

    const radios = document.querySelectorAll(
        'input[name="answer"]'
    );

    radios.forEach(radio => {

        radio.addEventListener("change", (e) => {

            userAnswers[currentQuestion] =
                Number(e.target.value);

        });

    });

}


nextBtn.addEventListener("click", () => {

    if(userAnswers[currentQuestion] === null){

        alert("Please select an answer.");

        return;
    }

    if(currentQuestion < questions.length - 1){

        currentQuestion++;
        showQuestion();

    } else {

        finishTest();

    }

});


previousBtn.addEventListener("click", () => {

    if(currentQuestion > 0){

        currentQuestion--;
        showQuestion();

    }

});


function updateProgress(){

    const percentage =
        ((currentQuestion + 1) / questions.length) * 100;

    progressFill.style.width =
        percentage + "%";

}


function startTimer(){

    timer = setInterval(() => {

        timeLeft--;

        let minutes =
            Math.floor(timeLeft / 60);

        let seconds =
            timeLeft % 60;

        timerElement.textContent =
            `${minutes}:${seconds
                .toString()
                .padStart(2, "0")}`;

        if(timeLeft <= 0){

            clearInterval(timer);

            alert("Time is over!");

            finishTest();

        }

    }, 1000);

}


function finishTest(){

    clearInterval(timer);

    let score = 0;

    questions.forEach((question, index) => {

        if(
            userAnswers[index] ===
            question.answer
        ){
            score++;
        }

    });

    showResults(score);

}


function showResults(score){

    testContainer.style.display = "none";
    resultsScreen.style.display = "block";

    finalScore.textContent =
        `${score} / ${questions.length}`;

    let level = "";
    let message = "";

    if(score <= 8){

        level = "A1";

        message =
            "You are starting your English learning journey.";

    }

    else if(score <= 14){

        level = "A2";

        message =
            "You can communicate in everyday situations.";

    }

    else if(score <= 20){

        level = "B1";

        message =
            "You can handle most common conversations confidently.";

    }

    else if(score <= 25){

        level = "B2";

        message =
            "You can communicate fluently in many contexts.";

    }

    else if(score <= 28){

        level = "C1";

        message =
            "You have advanced English skills.";

    }

    else{

        level = "C2";

        message =
            "You demonstrate near-native proficiency.";

    }

    englishLevel.textContent = level;
    feedback.textContent = message;

}


restartBtn.addEventListener("click", () => {

    location.reload();

});