import { useState } from "react";
import RadioButtons from "./RadioButtons";
import Checkboxes from "./CheckBoxes";
import AnswersList from "./AnswersList";

 const initialFormState = {
    best: {
      yellow: false,
      squeaks: false,
      logo: false,
      big: false
    },
    worst: {
      yellow: false,
      squeaks: false,
      logo: false,
      big: false
    },
    consistency: "",
    color: "",
    logo: "",
    timeSpent: {
      swimming: false,
      bathing: false,
      chatting: false,
      noTime: false
    },
    review: "",
    username: "",
    email: ""
  }

const features = ["It's yellow!", "It squeaks!", "It has a logo!", "It's big!"]
const featureNames = ["yellow", "squeaks", "logo", "big"]
const timeSpent = ["Swimming", "Bathing", "Chatting", "I don't like to spend time with it"]
const timeNames = ["swimming", "bathing", "chatting", "noTime"]

function Survey() {
  const [open, setOpen] = useState(false); //Ignore this state
  const [form, setForm] = useState(initialFormState)
  const [answersList, setAnswersList] = useState([])
  

  function handleChange(event){
    const {name, value, type, checked} = event.target
    
    if (type === "checkbox"){
      setForm({
        ...form,
        [name]: {
          ...form[name],
          [value]: checked
        }
      })
    }
    else
      setForm({...form, [name]: value})
  }

  function handleSubmit(event){
    event.preventDefault();
    setAnswersList([...answersList, form])
    setForm(structuredClone(initialFormState))
  }

  function onEdit(data){
    setForm(structuredClone(data))
    setAnswersList(answersList.filter((item) => item.id != data.id))
  }

  return (
    <main className="survey">
      <section className={`survey__list ${open ? "open" : ""}`}>
        <h2>Answers list</h2>
        <AnswersList answersList={answersList} onEdit={onEdit}/>
      </section>
      <section className="survey__form">
        <form className="form" onSubmit={handleSubmit}>
          <h2>Tell us what you think about your rubber duck!</h2>
          <div className="form__group">
            <h3>What would you say are the best features of your rubber duck?</h3>
            <Checkboxes name="best" formValue={form.best} handleChange={handleChange} options={features} optionNames={featureNames}/>
          </div>
          <div className="form__group">
            <h3>What would you say are the worst nags of your rubber duck?</h3>
            <Checkboxes name="worst" formValue={form.worst} handleChange={handleChange} options={features} optionNames={featureNames}/>
          </div>
          <div className="form__group radio">
            <h3>How do you rate your rubber duck consistency?</h3>
            <RadioButtons name="consistency" handleChange={handleChange} formValue={form.consistency}/>
          </div>
          <div className="form__group radio">
            <h3>How do you rate your rubber duck colour?</h3>
            <RadioButtons name="color" handleChange={handleChange} formValue={form.color}/>
          </div>
          <div className="form__group radio">
            <h3>How do you rate your rubber duck logo?</h3>
            <RadioButtons name="logo" handleChange={handleChange} formValue={form.logo}/>
          </div>
          <div className="form__group">
            <h3>How do you like to spend time with your rubber duck</h3>
            <Checkboxes name="timeSpent" formValue={form.timeSpent} handleChange={handleChange} options={timeSpent} optionNames={timeNames}/>
          </div>
          <label>
            What else have you got to say about your rubber duck?
            <textarea
              name="review"
              cols="30"
              rows="10"
              onChange={handleChange}
              value={form.review}
            ></textarea>
          </label>
            <label>
              Put your name here (if you feel like it):
              <input
                type="text"
                name="username"
                onChange={handleChange}
                value={form.username} />
            </label>
            <label>
              Leave us your email pretty please??
              <input
              type="email"
              name="email"
              onChange={handleChange}
              value={form.email} />
            </label>
              <input className="form__submit" type="submit" value="Submit Survey!" />
        </form>
      </section>
    </main>
  );
}

export default Survey;
