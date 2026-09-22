import { useState } from "react";
import RadioFormGeneric from "./RadioFormGeneric";
import CheckBoxFormGeneric from "./CheckBoxFormGeneric";
import AnswersList from "./AnswersList";

function Survey() {
  const [open, setOpen] = useState(false); //Ignore this state

  const [answersList, setAnswersList] = useState([]);

  const [surveyData, setSurveyData] = useState({
      best : [],
      worst: [],
      consistancy: "",
      colour: "",
      logo: "",
      time: [],
      whatElse: "",
      username: "",
      email: ""
  })

  function handleChange(e) {
    const { name, value } = e.target;
    setSurveyData((prev) => ({ ...prev, [name]: value }));
  }

  function handleCheckBoxChange(e) {
    const {name, value, checked} = e.target;
    setSurveyData((prev) => ({

      ...prev,
      [name]: checked ? [...prev[name], value]
      : prev[name].filter((v) => v !== value),

    }))
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(surveyData);

    setAnswersList((prev) => [...prev, surveyData]);

    setSurveyData((prev) =>
      Object.fromEntries(Object.entries(prev).map(([key, value]) => [
        key,
        Array.isArray(value) ? [] : ""
      ]))
    );
  }

  const OPTIONS_BestAndWorst = [
    { value: "Yellow", label: "It's yellow!" },
    { value: "Squeeky", label: "It squeeks!" },
    { value: "Logo", label: "It has a logo!" },
    { value: "Size", label: "It's big!" },
  ]

  const OPTIONS_TimeSpent = [
    { value: "Swimming", label: "Swimming" },
    { value: "Bathing", label: "Bathing" },
    { value: "Chatting", label: "Chatting" },
    { value: "No time", label: "I don't like to spend time with it" },
  ]

  return (
    <main className="survey">
      <section className={`survey__list ${open ? "open" : ""}`}>
        <h2>Answers list</h2>
        <AnswersList answersList = {answersList} />
      </section>
      <section className="survey__form">
        <form className="form" onSubmit = {handleSubmit}>
        <h2>Tell us what you think about your rubber duck!</h2>

          <CheckBoxFormGeneric
            header={"What would you say that are the best features of your rubber duck"}
            name = {"best"}
            optionsBox={OPTIONS_BestAndWorst}
            checkBox={surveyData.best}
            setCheckBox={handleCheckBoxChange}
          />

          <CheckBoxFormGeneric
            header={"What would you say that are the worst bits of your rubber duck"}
            name = {"worst"}
            optionsBox={OPTIONS_BestAndWorst}
            checkBox={surveyData.worst}
            setCheckBox={handleCheckBoxChange}
          />

          <RadioFormGeneric 
            header = {"How do you rate your rubber duck consistancy?"}
            name = {"consistancy"}
            radio = {surveyData.consistancy}
            setRadio = {handleChange}
          />

          <RadioFormGeneric 
            header = {"How do you rate your rubber duck colour?"}
            name = {"colour"}
            radio = {surveyData.colour}
            setRadio = {handleChange}
          />

          <RadioFormGeneric 
            header = {"How do you rate your rubber duck logo?"}
            name = {"logo"}
            radio = {surveyData.logo}
            setRadio = {handleChange}
          />

          <CheckBoxFormGeneric
            header={"How do you like to spend time with your rubber duck"}
            name = {"time"}
            optionsBox={OPTIONS_TimeSpent}
            checkBox={surveyData.time}
            setCheckBox={handleCheckBoxChange}
          />

          <label>
          What else have you got to say about your rubber duck?
            <textarea
              name="whatElse"
              cols="30"
              rows="10"
              value={surveyData.whatElse}
              onChange={handleChange}
            >
            </textarea>
          </label>
          
          <label>
          Put your name here (if you feel like it):
            <input
              type="text"
              name="username"
              value={surveyData.username}
              onChange={handleChange}/>
              
          </label>

          <label>
          Leave us your email pretty please??
            <input
              type="email"
              name="email"
              value={surveyData.email}
              onChange={handleChange} />
          </label>

          <input 
            className="form__submit"
            type="submit"
            value="Submit Survey!"/>

        </form>
      </section>
    </main>
  );
}

export default Survey;
