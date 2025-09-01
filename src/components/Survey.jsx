import { useState } from "react";
import AnswersList from "./AnswersList";

function Survey() {
  const [open, setOpen] = useState(false); //Ignore this state


    const [answers, setAnswers] = useState([
    {
      username: "anon",
      email: "default@mail.com",
      color: "3",
      timeSpent: ["swimming"],
      review: "text",


    },
  ]);

    const [formData, setFormData] = useState({

    username: "",
    email: "",
    color: "",
    timeSpent: [],
    review: "",
  });


    const handleChange = (event) => {
    const { name, value, type } = event.target;

    if (type === "checkbox") {
      if (event.target.checked) {
        setFormData((data) => ({ ...data, [name]: [...data[name], value]})); 
      }
      else {
        setFormData((data) => ({ ...data, [name]: data[name].filter((item) => item != value)})); 
      }
    } else {
      setFormData({ ...formData, [event.target.name]: event.target.value });
    }
    console.log(formData);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log(formData);

    setAnswers([
      ...answers,
      {

        username: formData.username,
        email: formData.email,
        color: formData.color,
        timeSpent: formData.timeSpent,
        review: formData.review,
        /*
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        email: formData.email,
        complaint: formData.complaint,
        contact: formData.contact,
        consent: formData.consent,
        */
      },
    ]);
    console.log(answers);
    setFormData({

      username: "",
      email: "",
      color: "",
      timeSpent: [],
      review: "",


      /*
      name: "",
      address: "",
      phone: "",
      email: "",
      complaint: "",
      contact: "",
      consent: false,
      */
    });
  };



  return (
      <main className="survey">
        <section className={`survey__list ${open ? "open" : ""}`}>
          <h2>Answers list</h2>
          <AnswersList answersList={answers}/>
        </section>
        <section className="survey__form">
          <form className="form" onSubmit={handleSubmit}>
            <h2>Tell us what you think about your rubber duck!</h2>
            <div className="form__group radio">
              <h3>How do you rate your rubber duck color?</h3>

              <ul>
                <li>
                  <input id="color-one" type="radio" name="color" value="1" onChange={handleChange} checked={formData.color === "1"}/><label
                    htmlFor="color-one"
                    >1</label
                  >
                </li>
                <li>
                  <input id="color-two" type="radio" name="color" value="2" onChange={handleChange} checked={formData.color === "2"} /><label
                    htmlFor="color-two"
                    >2</label
                  >
                </li>
                <li>
                  <input id="color-three" type="radio" name="color" value="3" onChange={handleChange} checked={formData.color === "3"}/><label
                    htmlFor="color-three"
                    >3</label
                  >
                </li>
                <li>
                  <input id="color-four" type="radio" name="color" value="4" onChange={handleChange} checked={formData.color === "4"} /><label
                    htmlFor="color-four"
                    >4</label
                  >
                </li>
              </ul>

            </div>
            <div className="form__group">
              <h3>How do you like to spend time with your rubber duck</h3>
              
              <ul>
                <li>
                  <label
                    ><input
                      name="timeSpent"
                      type="checkbox"
                      value="swimming"
                      id="swimming"
                      checked={formData.timeSpent.includes("swimming")}
                      onChange={handleChange} 
                    />Swimming</label
                  >
                </li>
                <li>
                  <label
                    ><input 
                    name="timeSpent" 
                    type="checkbox" 
                    value="bathing"
                    id="bathing"
                    checked={formData.timeSpent.includes("bathing")} 
                    onChange={handleChange} 
                    />Bathing</label
                  >
                </li>
                <li>
                  <label
                    ><input
                      name="timeSpent"
                      type="checkbox"
                      value="chatting"
                      id="chatting"
                      checked={formData.timeSpent.includes("chatting")} 
                      onChange={handleChange} 
                    />Chatting</label
                  >
                </li>
                <li>
                  <label
                    ><input 
                    name="timeSpent" 
                    type="checkbox" 
                    value="noTime" 
                    id="noTime"
                    checked={formData.timeSpent.includes("noTime")} 
                    onChange={handleChange} 
                    />{"I don't like to spend time with it"}</label
                  >
                </li>
              </ul>

            </div>
            <label
              >What else have you got to say about your rubber duck?<textarea
                name="review"
                id="review"
                cols="30"
                rows="10"
                value={formData.review}
                onChange={handleChange}
              ></textarea></label
            ><label
              >Put your name here (if you feel like it):<input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange} 
                /></label
            ><label
              >Leave us your email pretty please??<input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                /></label
            >
            <input className="form__submit" type="submit" value="Submit Survey!" />
          </form>
        </section>
      </main>
  );
}

export default Survey;
