/* eslint-disable react/prop-types */
// Components don't need to be separeted into individual files
// Here we have a smaller component that helps compose the AnswersItem below

const features = ["It's yellow!", "It squeaks!", "It has a logo!", "It's big!"]
const timeSpentOptions = ["Swimming", "Bathing", "Chatting", "I don't like to spend time with it"]

function ItemsList({ list = {}, options }) {
  return (
    <ul>
      {Object.entries(list).map(([key, value], i) =>
        value ? <li key={key}>{options[i]}</li> : null
      )}
    </ul>
  );
}


// This is the main component being exported from this file
export default function AnswersItem({
  // Feel free to change this props names to what suits you best
  // Rememeber here we're destructuring answerItem, which is the prop name that we've passed
  answerItem: { best, worst, consistency, color, logo, timeSpent, username, review }, onEdit
}) {
  return (
    <li>
      <article className="answer">
        <h3>{username || "Anon"} said:</h3>
        <p><em>What would you say are the best features of your rubber duck?</em></p>
          <ItemsList list={best} options={features}/>
        
        <p><em>What would you say are the worst nags of your rubber duck?</em></p>
          <ItemsList list={worst} options={features}/>
        
        <p><em>How do you rate your rubber duck consistency?</em></p>
          <span className="answer__line">{consistency}</span>
        
        <p>
          <em>How do you rate your rubber duck colour?</em>
          <span className="answer__line">{color}</span>
        </p>
        <p>
          <em>How do you rate your rubber duck logo?</em>
          <span className="answer__line">{logo}</span>
        </p>
        <p>
          <em>How do you like to spend time with your rubber duck?</em>
          <ItemsList list={timeSpent} options={timeSpentOptions}/>
        </p>
        <p><em>What else have you got to say about your rubber duck?</em></p>
          <span className="answer__line">{review}</span>
      </article>
      <button onClick={onEdit}>Edit</button>
    </li>
  );
}
