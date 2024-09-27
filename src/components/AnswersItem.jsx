// Components don't need to be separeted into individual files
// Here we have a smaller component that helps compose the AnswersItem below

const answersSet = {
  swimming: "Swimming",
  bathing: "Bathing",
  chatting: "Chatting",
  noTime: "I don't like to spend time with it"
};

function ItemsList({ list }) {
  return (
    <ul>
      {list.map((item) => (
        <li>{answersSet[item]}</li>
      ))}
    </ul>
  );
}

// This is the main component being exported from this file
export default function AnswersItem({
  // Feel free to change this props names to what suits you best
  // Rememeber here we're destructuring answerItem, which is the prop name that we've passed
  answerItem: { id, username, email, color, timeSpent, review }, answersList, setFormData, setAnswersIndex, setAnswersList, answersIndex, index
}) {
  const handleUpdate = () => {
    const answerItem = {
      id: id,
      username: username,
      email: email,
      color: color,
      timeSpent: timeSpent,
      review: review
    }
    setFormData(answerItem)
    setAnswersIndex(index)
  }

  const handleDelete = () => {
    const initialFormData = {
      id: "",
      username: "",
      email: "",
      color: "",
      timeSpent: [],
      review: ""
    }
    // Update form and index...
    setFormData(initialFormData)
    setAnswersIndex(answersIndex - 1)

    // Get a copy of the answerslist and remove the element...
    const answers = answersList.slice()
    answers.splice(id, 1)
    setAnswersList(answers)

    // Remove it from the database...
    fetch(`http://localhost:3000/answers/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      }
    })
  }
  return (
    <li>
      <article className="answer">
        <h3>{username || "Anon"} said:</h3>
        <p>
          <em>How do you rate your rubber duck colour?</em>
          <span className="answer__line">{color}</span>
        </p>
        <p>
          <em>How do you like to spend time with your rubber duck?</em>
          <ItemsList list={timeSpent} />
        </p>
        <p>
          <em>What else have you got to say about your rubber duck?</em>
          <span className="answer__line">{review}</span>
        </p>
        <button className="edit_button" id="edit_button" onClick={handleUpdate}>Edit</button>
        <button className="edit_button" id="edit_button" onClick={handleDelete}>Delete</button>
      </article>
    </li>
  );
}
