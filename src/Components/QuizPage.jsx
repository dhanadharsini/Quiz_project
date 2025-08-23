import data from '../data'
import React, { useState } from "react";
import Question from './Question'
 
function QuizPage() {
 const [submitted,setSubmitted]=React.useState(false)
 const [score,setScore]=React.useState(0)
 const [answers,setAnswers]=React.useState({})
 function handleAnswer(question,selectedOption){
    setAnswers(prev=>({
      ...prev,
      [question]:selectedOption
    }))
 }
  function handleSubmit(){
    let count=0;
    data.forEach(item =>{
      if(answers[item.question]===item.correct){
        count++;
      }
    })
    setScore(count)
    setSubmitted(true)
  }
  const questions = data.map(item => (
    <Question 
      key={item.id}
      question={item.question}
      option1={item.option1}
      option2={item.option2}
      option3={item.option3}
      option4={item.option4}
      correct={item.correct}
      submitted={submitted}
      onAnswer={handleAnswer}
    />
  ))

  return (
    <div >
     {questions}
     <div>
{ !submitted?<button className="submit" onClick={handleSubmit}>Submit</button>:
<div className="final">
   <h1>Score is {score}/{data.length}</h1> 
   <button className="newgame">New Game</button>
   </div>
}     </div>
    </div>
  )
}

export default QuizPage
