import './App.css'
import React from 'react'
import StartPage from './Components/StartPage'
import QuizPage from './Components/QuizPage'
import Question from './Components/Question'

function App() {
  const [quizStarted, setQuizStarted] = React.useState(false)
    
  return (
    <>
      {quizStarted ? <QuizPage/> : <StartPage onStart={() => setQuizStarted(true)} />}
      
    </>
  )
}

export default App
