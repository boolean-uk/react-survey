import { useState } from "react";
import AnswersList from "./AnswersList";



function Survey() {
  const [open, setOpen] = useState(false); //Ignore this state

  const initialForm = {
    color: "",
    spendTime: [],
    review: "",
    username: "",
    email: "",
  };

  const [form, setForm] = useState(initialForm);
  const [color, setColor] = useState("");
  const [userName, setUserName] = useState("");

  function handleChange(event){
    const inputName = event.target.name;
    const inputValue = event.target.value;
    const inputType = event.target.type;
    const checked = event.target.checked;

    if(inputName === "color"){
      setForm({...form, color: inputValue})
    }

    if (inputType === "checkbox" && inputName === "spendTime"){
      setForm(prev => ({...prev, spendTime: checked
          ? [...prev.spendTime, inputValue]               
          : prev.spendTime.filter(v => v !== inputValue),   
      }));
      return;
    }


    if(inputName === "review"){
      setForm({...form, review: inputValue})
    }

    if(inputName === "username"){
      setForm({...form, username: inputValue})
    }

    if(inputName === "email"){
      setForm({...form, email: inputValue})
    }

  }

  function handleSubmit(event){
    event.preventDefault();

    const formList = {
      color: form.color,
      spendTime: form.spendTime,
      review: form.review,
      username: form.username,
      email: form.email
    }

    console.log("Survey answers:", formList);

    setForm(initialForm);
  }

  return (
    <main className="survey">
      <section className={`survey__list ${open ? "open" : ""}`}>
        <h2>Answers list</h2>
        {/* answers should go here */}
      </section>
      <section className="survey__form">
        <form className="form" onSubmit={handleSubmit}>
          <h2>Tell us what you think about your rubber duck!</h2>
          <div className="form__group radio">
            <h3>How do you rate your rubber duck colour?</h3>
            {/* <!-- This is a radio buttons group --> */}
            <ul>
              <li>
                <input 
                  onChange={handleChange}
                  id="color-one" 
                  type="radio" 
                  name="color" 
                  value="1"
                  checked={form.color === "1"} 
                />
                <label htmlFor="color-one">1</label>
              </li>
              <li>
                <input 
                  onChange={handleChange}
                  id="color-two" 
                  type="radio" 
                  name="color" 
                  value="2"
                  checked={form.color === "2"}  
                />
                <label htmlFor="color-two">2</label>
              </li>
              <li>
                <input
                  onChange={handleChange}
                  id="color-three" 
                  type="radio" 
                  name="color" 
                  value="3" 
                  checked={form.color === "3"} 
                />
                <label htmlFor="color-three">3</label>
              </li>
              <li>
                <input
                  onChange={handleChange} 
                  id="color-four" 
                  type="radio" 
                  name="color" 
                  value="4"
                  checked={form.color === "4"} 
                />
                <label htmlFor="color-four">4</label>
              </li>
            </ul>

          </div>
          <div className="form__group">
            <h3>How do you like to spend time with your rubber duck</h3>
            {/* <!-- checkboxes go here --> */}
            <ul>
              <li>
                <label>
                  <input
                    onChange={handleChange}
                    name="spendTime"
                    type="checkbox"
                    value="swimming"
                    checked={form.spendTime.includes("swimming")}
                  />
                  Swimming
                </label>
              </li>
              <li>
                <label>
                  <input 
                    onChange={handleChange}
                    name="spendTime" 
                    type="checkbox" 
                    value="bathing"
                    checked={form.spendTime.includes("bathing")}
                  />
                  Bathing
                </label>
              </li>
              <li>
                <label>
                  <input
                    onChange={handleChange}
                    name="spendTime"
                    type="checkbox"
                    value="chatting"
                    checked={form.spendTime.includes("chatting")}
                  />
                  Chatting
                </label>
              </li>
              <li>
                <label>
                  <input
                    onChange={handleChange}
                    name="spendTime" 
                    type="checkbox" 
                    value="noTime"
                    checked={form.spendTime.includes("noTime")}
                  />
                  I don&apos;t like to spend time with it
                </label>
              </li>
            </ul>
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
              value={form.username} 
              onChange={handleChange}
            />
          </label>
          <label>
            Leave us your email pretty please??
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </label>
          <input className="form__submit" type="submit" value="Submit Survey!" />
        </form>
      </section>
    </main>
  );
}

export default Survey;
