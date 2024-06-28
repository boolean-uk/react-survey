import { useState, useEffect } from "react";
import AnswersList from "./AnswersList";

function Survey() {
  const [answers, setAnswers] = useState([]);
  const [formState, setFormState] = useState({
    username: "",
    email: "",
    colour: "",
    timeSpent: [],
    review: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/answers", {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `Network response was not ok: ${response.statusText}`
          );
        }
        return response.json();
      })
      .then((data) => {
        console.log("Fetched Data:", data);
        setAnswers(data);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    if (type === "checkbox") {
      setFormState((prevState) => {
        const newTimeSpent = checked
          ? [...prevState.timeSpent, value]
          : prevState.timeSpent.filter((time) => time !== value);
        return { ...prevState, timeSpent: newTimeSpent };
      });
    } else {
      setFormState((prevState) => ({ ...prevState, [name]: value }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const method = editIndex !== null ? "PUT" : "POST";
    const url =
      editIndex !== null
        ? `http://localhost:5000/answers/${editIndex + 1}`
        : "http://localhost:5000/answers";

    fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify(formState),
    })
      .then((response) => response.json())
      .then((newAnswer) => {
        console.log("Submitted Answers:", formState); // Log the submission to the console

        if (editIndex !== null) {
          const updatedAnswers = [...answers];
          updatedAnswers[editIndex] = newAnswer;
          setAnswers(updatedAnswers);
          setEditIndex(null);
        } else {
          setAnswers((prevAnswers) => [...prevAnswers, newAnswer]);
        }

        // Reset the form state after submission
        setFormState({
          username: "",
          email: "",
          colour: "",
          timeSpent: [],
          review: "",
        });
      })
      .catch((error) => console.error("Error submitting data:", error));
  };

  const handleEdit = (index) => {
    setFormState(answers[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    fetch(`http://localhost:5000/answers/${index + 1}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    })
      .then(() => {
        setAnswers((prevAnswers) => prevAnswers.filter((_, i) => i !== index));
      })
      .catch((error) => console.error("Error deleting data:", error));
  };

  return (
    <main className="survey">
      <section className="survey__list">
        <h2>Answers list</h2>
        {console.log("Answers:", answers)}
        <AnswersList
          answersList={answers}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>
      <section className="survey__form">
        <form onSubmit={handleSubmit} className="form">
          <h2>Tell us what you think about your rubber duck!</h2>
          <div className="form__group radio">
            <h3>How do you rate your rubber duck colour?</h3>
            <ul>
              <li>
                <input
                  id="color-one"
                  type="radio"
                  name="colour"
                  value="1"
                  checked={formState.colour === "1"}
                  onChange={handleChange}
                />
                <label htmlFor="color-one">1</label>
              </li>
              <li>
                <input
                  id="color-two"
                  type="radio"
                  name="colour"
                  value="2"
                  checked={formState.colour === "2"}
                  onChange={handleChange}
                />
                <label htmlFor="color-two">2</label>
              </li>
              <li>
                <input
                  id="color-three"
                  type="radio"
                  name="colour"
                  value="3"
                  checked={formState.colour === "3"}
                  onChange={handleChange}
                />
                <label htmlFor="color-three">3</label>
              </li>
              <li>
                <input
                  id="color-four"
                  type="radio"
                  name="colour"
                  value="4"
                  checked={formState.colour === "4"}
                  onChange={handleChange}
                />
                <label htmlFor="color-four">4</label>
              </li>
            </ul>
          </div>
          <div className="form__group">
            <h3>How do you like to spend time with your rubber duck</h3>
            <ul>
              <li>
                <label>
                  <input
                    name="spend-time"
                    type="checkbox"
                    value="swimming"
                    checked={formState.timeSpent.includes("swimming")}
                    onChange={handleChange}
                  />
                  Swimming
                </label>
              </li>
              <li>
                <label>
                  <input
                    name="spend-time"
                    type="checkbox"
                    value="bathing"
                    checked={formState.timeSpent.includes("bathing")}
                    onChange={handleChange}
                  />
                  Bathing
                </label>
              </li>
              <li>
                <label>
                  <input
                    name="spend-time"
                    type="checkbox"
                    value="chatting"
                    checked={formState.timeSpent.includes("chatting")}
                    onChange={handleChange}
                  />
                  Chatting
                </label>
              </li>
              <li>
                <label>
                  <input
                    name="spend-time"
                    type="checkbox"
                    value="noTime"
                    checked={formState.timeSpent.includes("noTime")}
                    onChange={handleChange}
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
              value={formState.review}
              onChange={handleChange}
            ></textarea>
          </label>
          <label>
            Put your name here (if you feel like it):
            <input
              type="text"
              name="username"
              value={formState.username}
              onChange={handleChange}
            />
          </label>
          <label>
            Leave us your email pretty please??
            <input
              type="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
            />
          </label>
          <input
            className="form__submit"
            type="submit"
            value="Submit Survey!"
          />
        </form>
      </section>
    </main>
  );
}

export default Survey;
