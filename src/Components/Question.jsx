import React, { useState } from "react";

function Question(props) {
  const [selectedOption, setSelectedOption] = useState(null);

  function handleClick(option) {
    if (props.submitted) return; 
    setSelectedOption(option);
    if (props.onAnswer) {
      props.onAnswer(props.question, option); 
    }
  }
  function getOptionClass(option){
    if(!props.submitted){
      return selectedOption === option?"optcolor":"option";
    }
    if(option===props.correct) return "correct";
    if(option === selectedOption && option !==props.correct)
    {
      return "wrong";
    }
    return "option";
  }
  return (
    <div className="container">
      <h2 className="question">{props.question}</h2>
      <div className="options">
        <div
          className={getOptionClass(props.option1)}
          onClick={() => handleClick(props.option1)}
        >
          {props.option1}
        </div>
        <div
          className={getOptionClass(props.option2)}
          onClick={() => handleClick(props.option2)}
        >
          {props.option2}
        </div>
        <div
          className={getOptionClass(props.option3)}
          onClick={() => handleClick(props.option3)}
        >
          {props.option3}
        </div>
        <div
          className={getOptionClass(props.option4)}
          onClick={() => handleClick(props.option4)}
        >
          {props.option4}
        </div>
      </div>
    </div>
  );
}

export default Question;
