import { useState, useEffect } from "react";
import AnswersList from "./AnswersList";

function Survey() {
  const [open, setOpen] = useState(false); //Ignore this state

  const initialFormData = {
    id: "",
    username: "",
    email: "",
    color: "",
    timeSpent: [],
    review: ""
  }

  const [answersList, setAnswersList] = useState([])
  const [formData, setFormData] = useState(initialFormData);
  const [answersIndex, setAnswersIndex] = useState(0)

  
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("http://localhost:3000/answers");
      const jsonData = await response.json();
      setAnswersList(jsonData);
      setAnswersIndex(jsonData.length)
    };
    fetchData();
  }, []);


  const handleSubmit = (event) => {
    event.preventDefault();

    const data = {...formData, id: '' + answersIndex}

    // If this is true, then it means we are editing an answer
    if (answersIndex < answersList.length) {
      fetch(`http://localhost:3000/answers/${answersIndex}`, {
        method: "PUT",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const answers = answersList.slice()
      answers[answersIndex] = data
      setAnswersList(answers)
      setAnswersIndex(answersList.length)
    } else {

      fetch("http://localhost:3000/answers", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      setAnswersList([...answersList, data])
      setAnswersIndex(1 + answersIndex)
    }
    setFormData(initialFormData)
    console.log(answersList)
  };


  const handleChange = (event) => {
    const {name, value, type, checked} = event.target 
    if (type === "checkbox") {
      const timeSpent = !checked ? formData.timeSpent.filter((a) => a !== value) : [...formData.timeSpent, value]
      setFormData({ ...formData, [name]: timeSpent });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    console.log(formData);
  };


  const colorChecked = (color) => {
    return '' + color === formData.color
  }

  const timeSpentChecked = (timeSpent) => {
    return formData.timeSpent.includes(timeSpent)
  }

  return (
    <main className="survey">
      <section className={`survey__list ${open ? "open" : ""}`}>
        <h2>Answers list</h2>
        <AnswersList answersList={answersList} setFormData={setFormData} setAnswersIndex={setAnswersIndex}
        setAnswersList={setAnswersList} answersIndex={answersIndex}/>
      </section>
      <section className="survey__form">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Tell us what you think about your rubber duck!</h2>
        <div className="form__group radio">
          <h3>How do you rate your rubber duck colour?</h3>
          <ul>
            <li>
              <input id="color-one" type="radio" name="color" value="1" onChange={handleChange} checked={colorChecked(1)}/><label
                htmlFor="color-one"
                >1</label
              >
            </li>
            <li>
              <input id="color-two" type="radio" name="color" value="2" onChange={handleChange} checked={colorChecked(2)}/><label
                htmlFor="color-two"
                >2</label
              >
            </li>
            <li>
              <input id="color-three" type="radio" name="color" value="3" onChange={handleChange} checked={colorChecked(3)}/><label
                htmlFor="color-three"
                >3</label
              >
            </li>
            <li>
              <input id="color-four" type="radio" name="color" value="4" onChange={handleChange} checked={colorChecked(4)}/><label
                htmlFor="color-four"
                >4</label
              >
            </li>
          </ul>

        </div>
        <div className="form__group ">
          <h3>How do you like to spend time with your rubber duck</h3>
          <ul>
            <li>
              <label
                ><input
                  name="timeSpent"
                  type="checkbox"
                  value="swimming"
                  onChange={handleChange}
                  checked={timeSpentChecked("swimming")}
                />Swimming</label
              >
            </li>
            <li>
              <label
                ><input name="timeSpent" type="checkbox" value="bathing" onChange={handleChange} checked={timeSpentChecked("bathing")}/>Bathing</label
              >
            </li>
            <li>
              <label
                ><input
                  name="timeSpent"
                  type="checkbox"
                  value="chatting"
                  onChange={handleChange}
                  checked={timeSpentChecked("chatting")}
                />Chatting</label
              >
            </li>
            <li>
              <label
                ><input name="timeSpent" type="checkbox" value="noTime" onChange={handleChange} checked={timeSpentChecked("noTime")}/>I don't like to
                spend time with it</label
              >
            </li>
          </ul>
        </div>
        <label
          >What else have you got to say about your rubber duck?<textarea
            name="review"
            cols="30"
            rows="10"
            onChange={handleChange}
            value={formData.review}
          ></textarea></label
        ><label
          >Put your name here (if you feel like it):<input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange} /></label
        ><label
          >Leave us your email pretty please??<input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange} /></label
        ><input className="form__submit" type="submit" value="Submit Survey!" />
      </form>
      </section>
    </main>
  );
}

export default Survey;
