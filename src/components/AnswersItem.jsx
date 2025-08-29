// Components don't need to be separeted into individual files
// Here we have a smaller component that helps compose the AnswersItem below

const answersSet = {
  swimming: "Swimming",
  bathing: "Bathing",
  chatting: "Chatting",
  not: "I don't like to spend time with it",
  yellow: "It's yellow!",
  big: "It's big!",
  logo: "It has a logo!",
  squeaks: "It squeaks!"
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
  answerItem,
  setEdit,
  setRemove
}) {

  const{ name, colour, spend_time, bad_features, good_features, comment, consistency, logo } = answerItem

  const timeSpent = Object.entries(spend_time).filter(([key, value]) => value)
  .map(([key, value]) => key)

  const worstBits = Object.entries(bad_features).filter(([key, value]) => value)
  .map(([key, value]) => key)

  const bestBits = Object.entries(good_features).filter(([key, value]) => value)
  .map(([key, value]) => key)

  return (
    <li>
      <article className="answer">
      <button onClick={ () => setEdit({...answerItem})}> Edit </button>
      <button onClick={ () => setRemove({...answerItem})}> Remove </button>
        <h3>{name || "Anon"} said:</h3>
        <p>
          <em>What would you say are the best features of your rubber duck?</em>
          <ItemsList list={bestBits} />
        </p>
        <p>
          <em>What would you say are the worst bits of your rubber duck?</em>
          <ItemsList list={worstBits} />
        </p>
        <p>
          <em>How do you rate your rubber duck consistency?</em>
          <span className="answer__line">{consistency}</span>
        </p>
        <p>
          <em>How do you rate your rubber duck colour?</em>
          <span className="answer__line">{colour}</span>
        </p>
        <p>
          <em>How do you rate your rubber duck logo?</em>
          <span className="answer__line">{logo}</span>
        </p>
        <p>
          <em>How do you like to spend time with your rubber duck?</em>
          <ItemsList list={timeSpent} />
        </p>
        <p>
          <em>What else have you got to say about your rubber duck?</em>
          <span className="answer__line">{comment}</span>
        </p>
      </article>
    </li>
  );
}
