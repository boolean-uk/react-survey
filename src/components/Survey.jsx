import { useState, useEffect } from "react";
import AnswersList from "./AnswersList";

const initialFormState = {
  color: "",
  spendTime: [],
  review: "",
  username: "",
  email: "",
};

const API_URL = "http://localhost:3000/answers";

function Survey() {
  const [open] = useState(false);
  const [answersList, setAnswersList] = useState([]);
  const [formData, setFormData] = useState(initialFormState);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setAnswersList(data.reverse()));
  }, []);

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;

    if (type === "checkbox") {
      setFormData((prevFormData) => ({
        ...prevFormData,
        spendTime: checked
          ? [...prevFormData.spendTime, value]
          : prevFormData.spendTime.filter((item) => item !== value),
      }));
    } else {
      setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
    }
  };

  const handleEdit = (id) => {
    setEditingId(id);
    const answerToEdit = answersList.find((answer) => answer.id === id);
    setFormData({
      color: answerToEdit.colour,
      spendTime: answerToEdit.timeSpent,
      review: answerToEdit.review,
      username: answerToEdit.username,
      email: answerToEdit.email,
    });
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setAnswersList(answersList.filter((answer) => answer.id !== id));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newAnswer = {
      colour: formData.color,
      timeSpent: formData.spendTime,
      review: formData.review,
      username: formData.username,
      email: formData.email,
    };

    if (editingId !== null) {
      const response = await fetch(`${API_URL}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAnswer),
      });
      const updatedAnswer = await response.json();
      setAnswersList(
        answersList.map((answer) =>
          answer.id === editingId ? updatedAnswer : answer
        )
      );
      setEditingId(null);
    } else {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAnswer),
      });
      const savedAnswer = await response.json();
      setAnswersList([savedAnswer, ...answersList]);
    }

    setFormData(initialFormState);
  };

  return (
    <main className="survey">
      <section className={`survey__list ${open ? "open" : ""}`}>
        <h2>Answers list</h2>
        <AnswersList
          answersList={answersList}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>

      <section className="survey__form">
        <form className="form" onSubmit={handleSubmit}>
          <h2>Tell us what you think about your rubber duck!</h2>

          <div className="form__group radio">
            <h3>How do you rate your rubber duck colour?</h3>
            <ul>
              <li>
                <input id="color-one" type="radio" name="color" value="1" checked={formData.color === "1"} onChange={handleChange} />
                <label htmlFor="color-one">1</label>
              </li>
              <li>
                <input id="color-two" type="radio" name="color" value="2" checked={formData.color === "2"} onChange={handleChange} />
                <label htmlFor="color-two">2</label>
              </li>
              <li>
                <input id="color-three" type="radio" name="color" value="3" checked={formData.color === "3"} onChange={handleChange} />
                <label htmlFor="color-three">3</label>
              </li>
              <li>
                <input id="color-four" type="radio" name="color" value="4" checked={formData.color === "4"} onChange={handleChange} />
                <label htmlFor="color-four">4</label>
              </li>
            </ul>
          </div>

          <div className="form__group">
            <h3>How do you like to spend time with your rubber duck</h3>
            <ul>
              <li>
                <label>
                  <input name="spend-time" type="checkbox" value="swimming" checked={formData.spendTime.includes("swimming")} onChange={handleChange} />
                  Swimming
                </label>
              </li>
              <li>
                <label>
                  <input name="spend-time" type="checkbox" value="bathing" checked={formData.spendTime.includes("bathing")} onChange={handleChange} />
                  Bathing
                </label>
              </li>
              <li>
                <label>
                  <input name="spend-time" type="checkbox" value="chatting" checked={formData.spendTime.includes("chatting")} onChange={handleChange} />
                  Chatting
                </label>
              </li>
              <li>
                <label>
                  <input name="spend-time" type="checkbox" value="noTime" checked={formData.spendTime.includes("noTime")} onChange={handleChange} />
                  I don&apos;t like to spend time with it
                </label>
              </li>
            </ul>
          </div>

          <label htmlFor="review">
            What else have you got to say about your rubber duck?
          </label>
          <textarea id="review" name="review" cols="30" rows="10" value={formData.review} onChange={handleChange}></textarea>

          <label htmlFor="username">
            Put your name here (if you feel like it):
          </label>
          <input id="username" type="text" name="username" value={formData.username} onChange={handleChange} />

          <label htmlFor="email">Leave us your email pretty please??</label>
          <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} />

          <input className="form__submit" type="submit" value="Submit Survey!" />
        </form>
      </section>
    </main>
  );
}

export default Survey;
