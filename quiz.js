// Simple browser-console quiz game

const quizQuestions = [
  {
    question: "What keyword declares a block-scoped variable that can be reassigned?",
    answer: "let"
  },
  {
    question: "Which array method adds an item to the end of an array?",
    answer: "push"
  },
  {
    question: "What is the result of 2 + 2 in JavaScript?",
    answer: "4"
  },
  {
    question: "Which value represents the intentional absence of an object value?",
    answer: "null"
  },
  {
    question: "Which loop is commonly used when you know how many times to repeat?",
    answer: "for"
  },
  {
    question: "Which string method converts text to lowercase?",
    answer: "tolowercase"
  }
];

function runQuiz() {
  let score = 0;

  // Ask each question in order
  for (let i = 0; i < quizQuestions.length; i++) {
    const response = prompt(
      `Question ${i + 1} of ${quizQuestions.length}:\n${quizQuestions[i].question}`
    );

    // prompt() returns null if the participant presses Cancel
    if (response === null) {
      alert(
        `Quiz ended early. Your score is ${score} out of ${quizQuestions.length}.`
      );
      return;
    }

    // Ignore capitalization and spaces at the beginning or end
    const userAnswer = response.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert(`Not quite. The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // Show the final score after all questions
  alert(
    `Quiz complete! Your final score is ${score} out of ${quizQuestions.length}.`
  );
}

// Start the quiz
runQuiz();
