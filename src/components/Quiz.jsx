// import React from 'react'
// import cls from "./Quiz.module.scss"


import { useState } from "react"

const Quiz = ({question, answers, correctAnswer}) => {

    

    const [message, setMessage] = useState("")

    const handleClick = (answer) => {
           if (answer === correctAnswer) {
        setMessage("ПРАВИЛЬНО!");
            } else {
        setMessage("НЕПРАВИЛЬНО");
        }

    };

  return (
    <div>
        <h2>{question}</h2>

        {answers.map((answer, index) => (
            <button
            key={index}
            onClick={() => handleClick(answer)}
            >
            {answer}
            </button>
        ))}

        <p>{message}</p>
    </div>
  )
}

export default Quiz



