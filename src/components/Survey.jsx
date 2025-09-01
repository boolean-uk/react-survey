import { useState } from "react";
import AnswersList from "./AnswersList";

function Survey() {
  const [, setOpen] = useState(false); //Ignore this state 
  const [answersList, setAnswersList] = useState([]);
  const [answers, setAnswers] = useState({
    best: [],
    worst: [],
    consistency: "",
    color: "",
    logo: "",
    time: [],
    review: "",
    username: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);

    function handleCheckboxChange(e, key) {
    const { value, checked } = e.target;
    setAnswers((prev) => ({
      ...prev,
      [key]: checked
        ? [...prev[key], value]
        : prev[key].filter((v) => v !== value),
    }));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setAnswers((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

function handleSubmit(e)
    {e.preventDefault();
      const s={...answers,best:[...answers.best],worst:[...answers.worst],time:[...answers.time]};
      setAnswersList(prev=>[...prev,s]);
      setSubmitted(true);
      setOpen(true);
      setAnswers(
        {best:[],worst:[],consistency:"",color:"",logo:"",time:[],review:"",username:"",email:""});
      }


  return (
    <main className="survey">
      <section className={`survey__list`}>
        <h2>Answers list</h2>
        {submitted && <AnswersList answersList={answersList} />}
      </section>

      <section className="survey__form">
        <form className="form" onSubmit={handleSubmit}>
          <h2>What do you think is the best thing about your rubber duck?</h2>
          <ul className="survey__options">
            <li>
              <label
                ><input name="best" type="checkbox" value="yellow" checked={answers.best.includes("yellow")} onChange={e => handleCheckboxChange(e, "best")} /> Its yellow</label>
            </li>
            <li>
              <label
                ><input name="best" type="checkbox" value="squeaks" checked={answers.best.includes("squeaks")} onChange={e => handleCheckboxChange(e, "best")} /> It squeaks!</label>
            </li>
            <li>
              <label
                ><input name="best" type="checkbox" value="logo" checked={answers.best.includes("logo")} onChange={e => handleCheckboxChange(e, "best")} /> It has a logo!</label>
            </li>
            <li>
              <label
                ><input name="best" type="checkbox" value="big" checked={answers.best.includes("big")} onChange={e => handleCheckboxChange(e, "best")}  /> Its Big!</label>
            </li>
          </ul>
          <h2>What do you think is the worst thing about your rubber duck?</h2>
          <ul className="survey__options">
            <li>
              <label
                ><input name="worst" type="checkbox" value="yellow" checked={answers.worst.includes("yellow")} onChange={e => handleCheckboxChange(e, "worst")} /> Its yellow</label>
            </li>
            <li>
              <label
                ><input name="worst" type="checkbox" value="squeaks" checked={answers.worst.includes("squeaks")} onChange={e => handleCheckboxChange(e, "worst")}/> It squeaks!</label>
            </li>
            <li>
              <label
                ><input name="worst" type="checkbox" value="logo" checked={answers.worst.includes("logo")} onChange={e => handleCheckboxChange(e, "worst")}/> It has a logo!</label>
            </li>
            <li>
              <label
                ><input name="worst" type="checkbox" value="big" checked={answers.worst.includes("big")} onChange={e => handleCheckboxChange(e, "worst")} /> Its Big!</label>
            </li>
          </ul>
          <h2>How would you rate your rubber ducks consistency?</h2>
          <ul className="survey__options">
            <li>
              <input id="consistency-one" type="radio" name="consistency" value="1" checked={answers.consistency === "1"} onChange={handleChange} /><label>1</label>
            </li>
            <li>
              <input id="consistency-two" type="radio" name="consistency" value="2" checked={answers.consistency === "2"} onChange={handleChange} /><label>2</label>
            </li>
            <li>
              <input id="consistency-three" type="radio" name="consistency" value="3" checked={answers.consistency === "3"} onChange={handleChange}/><label>3</label>
            </li>
            <li>
              <input id="consistency-four" type="radio" name="consistency" value="4" checked={answers.consistency === "4"} onChange={handleChange}/><label>4</label>
            </li>
          </ul>
          <h2>How would you rate your rubber ducks color?</h2>
          <ul className="survey__options">
            <li>
              <input id="color-one" type="radio" name="color" value="1" checked={answers.color === "1"} onChange={handleChange}/><label>1</label>
            </li>
            <li>
              <input id="color-two" type="radio" name="color" value="2" checked={answers.color === "2"} onChange={handleChange} /><label>2</label>
            </li>
            <li>
              <input id="color-three" type="radio" name="color" value="3" checked={answers.color === "3"} onChange={handleChange} /><label>3</label>
            </li>
            <li>
              <input id="color-four" type="radio" name="color" value="4" checked={answers.color === "4"} onChange={handleChange} /><label>4</label>
            </li>
          </ul>
          <h2>How would you rate your rubber ducks logo?</h2>
          <ul className="survey__options">
            <li>
              <input id="logo-one" type="radio" name="logo" value="1" checked={answers.logo === "1"} onChange={handleChange} /><label>1</label>
            </li>
            <li>
              <input id="logo-two" type="radio" name="logo" value="2" checked={answers.logo === "2"} onChange={handleChange} /><label>2</label>
            </li>
            <li>
              <input id="logo-three" type="radio" name="logo" value="3" checked={answers.logo === "3"} onChange={handleChange} /><label>3</label>
            </li>
            <li>
              <input id="logo-four" type="radio" name="logo" value="4" checked={answers.logo === "4"} onChange={handleChange} /><label>4</label>
            </li>
          </ul>
          <h2>How do you like spending time with your rubber duck?</h2>
          <ul className="survey__options">
            <li>
              <label
                ><input name="time" type="checkbox" value="swimming" checked={answers.time.includes("swimming")} onChange={e => handleCheckboxChange(e, "time")}/> Swimming</label>
            </li>
            <li>
              <label
                ><input name="time" type="checkbox" value="bathing" checked={answers.time.includes("bathing")} onChange={e => handleCheckboxChange(e, "time")}/> Bathing</label>
            </li>
            <li>
              <label
                ><input name="time" type="checkbox" value="chatting" checked={answers.time.includes("chatting")} onChange={e => handleCheckboxChange(e, "time")}/> Chatting</label>
            </li>
            <li>
              <label
                ><input name="time" type="checkbox" value="noTime" checked={answers.time.includes("noTime")} onChange={e => handleCheckboxChange(e, "time")} /> I hate it</label>
            </li>
          </ul>
            <h2>What else have you got to say about your rubber duck?</h2>
          <textarea
            className="survey__review"
            name="review"
            rows="4"
            cols="50"
            placeholder="Your review here..."
            value={answers.review}
            onChange={handleChange}
          ></textarea>

          <h2>Put your name here (if you feel like it)</h2>
          <input
            className="survey__name"
            type="text"
            name="username"
            placeholder="Your name here..."
            value={answers.username}
            onChange={handleChange}
          />
          <h2>Leave us your email pretty please??</h2>
          <input
            className="survey__email"
            type="email"
            name="email"
            placeholder="Your email here..."
            value={answers.email}
            onChange={handleChange}
          />
          <button className="survey__submit" type="submit">Submit Survey!</button>
        </form>
      </section>
    </main>
  );
}

export default Survey;
