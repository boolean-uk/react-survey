import { useState } from "react";
import AnswersList  from "./AnswersList";

function Survey() {
  const [open, setOpen] = useState(false); //Ignore this state

  const [formAnswers, setFormAnswers] = useState([
    {
      duckRating: "3",
      timeSpent: ["chatting"],
      comment: "Here is the comment",
      email: "test@gmail.com",
      username: "JonatanTest",
    }
  ])

  const initialFormData = {
    duckRating: "",
    timeSpent: [],
    comment: "",
    email: "",
    username: "",
  }
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (event) => {
    const { name, value, type } = event.target;

    console.log(value)

    if (type === "checkbox") {
      if (event.target.checked) {
          // Add
          setFormData((prev) => ({
            ...prev,
            [name]: [...prev[name], value]
          }))
      }
      else {
        // Remove
        setFormData((prev) => ({
          ...prev,
          [name]: prev[name].filter((item) => item !== value)
        }))
      }
    } else {
      setFormData({ ...formData, [event.target.name]: event.target.value })
    }
    console.log(formData)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // console.log(formData);

    setFormAnswers([
      ...formAnswers,
      {
        duckRating: formData.duckRating,
        timeSpent: formData.timeSpent,
        comment: formData.comment,
        email: formData.email,
        username: formData.username,
      }
    ])
    setFormData(initialFormData)
    console.log(formAnswers)
  }

  return (
    <main className="survey">
      <section className={`survey__list ${open ? "open" : ""}`}>
        <h2>Answers list</h2>
        {/* answers should go here */}
        <AnswersList answersList={formAnswers}/>

      </section>
      <section className="survey__form">
        {
          <form className="form" onSubmit={handleSubmit}>
            <h2>Tell us what you think about the rubber duck!</h2>
            <div className="form__group radio">
              <h3>How do you rate your rubber duck colour?</h3>
              <input
                type="radio"
                id="duckRatingOne"
                value="1"
                name="duckRating"
                onChange={handleChange}
                checked={formData.duckRating === "1"}
              />
              <label htmlFor="duckRatingOne">
                1
              </label>
              <input
                type="radio"
                id="duckRatingTwo"
                value="2"
                name="duckRating"
                onChange={handleChange}
                checked={formData.duckRating === "2"}
              />
              <label htmlFor="duckRatingTwo">
                2
              </label>
              <input
                type="radio"
                id="duckRatingThree"
                value="3"
                name="duckRating"
                onChange={handleChange}
                checked={formData.duckRating === "3"}
              />
              <label htmlFor="duckRatingThree">
                3
              </label>
              <input
                type="radio"
                id="duckRatingFour"
                value="4"
                name="duckRating"
                onChange={handleChange}
                checked={formData.duckRating === "4"}
              />
              <label htmlFor="duckRatingFour">
                4
              </label>
            </div>

            <div className="form__group">
              <h3>How do you like to spend time with your rubber duck?</h3>
              <input
                type="checkbox"
                id="swimming"
                name="timeSpent"
                value="swimming"
                onChange={handleChange}
                checked={formData.timeSpent.includes("swimming")}
              />
              <label className="checkbox_label" htmlFor="swimming">
                Swimming
              </label>

              <input
                type="checkbox"
                id="bathing"
                name="timeSpent"
                value="bathing"
                onChange={handleChange}
                checked={formData.timeSpent.includes("bathing")}
              />
              <label className="checkbox_label" htmlFor="bathing">
                Bathing
              </label>

              <input
                type="checkbox"
                id="chatting"
                name="timeSpent"
                value="chatting"
                onChange={handleChange}
                checked={formData.timeSpent.includes("chatting")}
              />
              <label className="checkbox_label" htmlFor="chatting">
                Chatting
              </label>

              <input
                type="checkbox"
                id="noTime"
                name="timeSpent"
                value="noTime"
                onChange={handleChange}
                checked={formData.timeSpent.includes("noTime")}
              />
              <label className="checkbox_label" htmlFor="noTime">
                {"I don't like to spend time with it"}
              </label>
            </div>

            <div className="form__group">
              <h3>What else have you got to say about your rubber duck?</h3>
              <textarea
                id="comment"
                name="comment"
                rows="5"
                placeholder="Give me the gossip..."
                value={formData.comment}
                onChange={handleChange}
              />
            </div>

            <div className="form__group">
              <h3>Leave us your email pretty please??</h3>
              <input
                type="text"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form__group">
              <h3>Put your name here (if you feel like it):</h3>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="form__submit">
              Submit
            </button>
          </form>
        }
        </section>
    </main>
  );
}

export default Survey;
