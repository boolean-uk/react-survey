import { useState } from "react";
import Form from './Form';
import AnswersList from './AnswersList';

function Survey() {
  const [open, setOpen] = useState(false); //Ignore this state
  // store submitted answers in state
  // use it under Answers list in the return
  const [answers, setAnswers] = useState([]);

  return (
    <main className="survey">
      <section className={`survey__list ${open ? "open" : ""}`}>
        <h2>Answers list</h2>
          {answers.length > 0 ? (
          <AnswersList answersList={answers} />
        ) : (
          <p>No answers yet.</p>
        )}
      </section>
      <section className="survey__form">{
        <Form 
          onSubmitAnswer={(newAnswer) => setAnswers([...answers, newAnswer])}
        /> 
      }
      </section>
    </main>
  );
}

export default Survey;
