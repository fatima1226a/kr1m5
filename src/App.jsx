import Quiz from "./components/Quiz"
import data from "../src/data/data.json"

function App() {


  return (
    <>
      {data.map((item) => (
        <Quiz
          key={item.id}
          question={item.question}
          answers={item.answers}
          correctAnswer={item.correctAnswer}
        />
      ))}

    </>
  )
}

export default App
