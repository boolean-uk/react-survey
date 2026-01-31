import { useEffect, useState } from "react";

const API_URL = "http://localhost:3001/answers";

function Answers() {
  const [answers, setAnswers] = useState([]);
  const [form, setForm] = useState({ text: "", id: null });

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then(setAnswers);
  }, []);

  const handleChange = (e) => setForm({ ...form, text: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.id) {
      fetch(`${API_URL}/${form.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: form.text }),
      })
        .then((res) => res.json())
        .then((updated) => {
          setAnswers(answers.map((a) => (a.id === form.id ? updated : a)));
          setForm({ text: "", id: null });
        });
    } else {
      fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: form.text }),
      })
        .then((res) => res.json())
        .then((newAnswer) => {
          setAnswers([...answers, newAnswer]);
          setForm({ text: "", id: null });
        });
    }
  };

  const handleEdit = (answer) => setForm(answer);

  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, { method: "DELETE" }).then(() =>
      setAnswers(answers.filter((a) => a.id !== id))
    );
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={form.text}
          onChange={handleChange}
          placeholder="Your answer"
        />
        <button type="submit">{form.id ? "Update" : "Add"}</button>
      </form>
      <ul>
        {answers.map((answer) => (
          <li key={answer.id}>
            {answer.text}
            <button onClick={() => handleEdit(answer)}>Edit</button>
            <button onClick={() => handleDelete(answer.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Answers;
