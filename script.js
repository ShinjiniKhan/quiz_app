const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks and Text Markup Language", correct: false },
      { text: "Hyper Tech Making Language", correct: false },
    ],
  },
  {
    question: "Which CSS property is used to change the text color?",
    answers: [
      { text: "font-color", correct: false },
      { text: "text-color", correct: false },
      { text: "color", correct: true },
      { text: "fgcolor", correct: false },
    ],
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: [
      { text: "<!-- Comment -->", correct: false },
      { text: "// Comment", correct: true },
      { text: "/* Comment", correct: false },
      { text: "# Comment", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Jupiter", correct: false },
      { text: "Mars", correct: true },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "Which HTML element do we put the JavaScript in?",
    answers: [
      { text: "<js>", correct: false },
      { text: "<scripting>", correct: false },
      { text: "<script>", correct: true },
      { text: "<javascript>", correct: false },
    ],
  },
];

const startSc = document.querySelector(".start-screen");
const quizSc = document.querySelector(".quiz-screen");
const resultSc = document.querySelector(".result-screen");

const startBtn = document.getElementById("srt-btn");
const restBtn = document.getElementById("rsrt-btn");

const quesText = document.querySelector(".ques h3");
const optContainer = document.querySelector(".opts");
const quesCount = document.querySelector(".score p:first-child");
const scoreCount = document.querySelector(".score p:last-child");
const progBar = document.getElementById("bar");
const resBox = document.querySelector(".res-box");

let currQuesNo = 0;
let score = 0;

const showRes = () => {
  quizSc.classList.add("hide");
  resultSc.classList.remove("hide");

  const per = (score / questions.length) * 100;
  let msg = "";

  if (per <= 100 && per >= 90) {
    msg = "Outstanding !";
  } else if (per <= 90 && per >= 60) {
    msg = "Great Job !";
  } else if (per <= 60 && per >= 30) {
    msg = "Good efforts !";
  } else {
    msg = "Keep Practicing ";
  }

  resBox.innerHTML = `<p>You scored <span>${score}</span> out of <span>${questions.length}</span></p>
    <h3>${msg}</h3>`;
};

const selAnswer = (e) => {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    score++;
    selectedBtn.classList.add("correct");
  } else {
    selectedBtn.classList.add("incorrect");
  }

  for (let button of optContainer.children) {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  }

  setTimeout(() => {
    currQuesNo++;
    if (currQuesNo < questions.length) {
      showQues();
    } else {
      showRes();
    }
  }, 1500);
};

const showQues = () => {
  optContainer.innerHTML = "";
  const currQues = questions[currQuesNo];
  quesText.innerText = currQues.question;

  quesCount.innerHTML = `Question <span>${currQuesNo + 1}</span> of <span>${questions.length}</span>`;
  scoreCount.innerHTML = `Score : <span>${score}</span>`;

  const progPercent = ((currQuesNo + 1) / questions.length) * 100;
  progBar.style.width = `${progPercent}%`;

  currQues.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerText = answer.text;

    if (answer.correct) {
      button.dataset.correct = "true";
    }
    button.addEventListener("click", selAnswer);
    optContainer.appendChild(button);
  });
};

const startQuiz = () => {
  currQuesNo = 0;
  score = 0;

  startSc.classList.add("hide");
  resultSc.classList.add("hide");
  quizSc.classList.remove("hide");

  showQues();
};

startBtn.addEventListener("click", startQuiz);
restBtn.addEventListener("click", startQuiz);
