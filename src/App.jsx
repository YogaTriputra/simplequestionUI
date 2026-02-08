import React from "react";
import { questions } from "./data/questions";
import "./App.css";
function App() {
  const [current, setCurrent] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [showScore, setShowScore] = React.useState(false);
  const [selectedAnswer, setSelectedAnswer] = React.useState(null);
  const [isCorrect, setIsCorrect] = React.useState(null);

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);
    const isCorrectAnswer = index === questions[current].answer;
    setIsCorrect(isCorrectAnswer);

    
    setTimeout(() => {
      if (isCorrectAnswer) {
        setScore(score + 1);
      }
      
      const nextQuestion = current + 1;
      if (nextQuestion < questions.length) {
        setCurrent(nextQuestion);
      } else {
        setShowScore(true);
      }
      
      // Reset state untuk soal berikutnya
      setSelectedAnswer(null);
      setIsCorrect(null);
    }, 1000);
  };

  if (showScore) {
    return (
      <div>
        <h2>Quizz Completed!</h2>
        <p>Your Score: {score} / {questions.length}</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Quizz App</h1>
      <p>can u solve this quizz</p>
      <h2>
        {questions[current].questions}
      </h2>

      <div className="answer-section">
        {questions[current].options.map((option, index) => {
          let buttonClass = "";
          if (selectedAnswer === index) {
            buttonClass = isCorrect ? "correct" : "incorrect";
          }

          return (
            <button 
              key={index} 
              onClick={() => handleAnswer(index)}
              className={buttonClass}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default App
