const answersSet={yellow:"Its yellow",squeaks:"It squeaks!",logo:"It has a logo!",big:"Its Big!",swimming:"Swimming",bathing:"Bathing",chatting:"Chatting",noTime:"I don't like to spend time with it"};

function ItemsList({ list }) {
  return (
    <ul>
      {list.map((item) => (
        <li key={item}>{answersSet[item]}</li>
      ))}
    </ul>
  );
}

// This is the main component being exported from this file
export default function AnswersItem({
  answerItem: { best, worst, consistency, logo, username, color, time, review }
}) {
  return (
    <li>
      <article className="answer">
        <h3>{username || "This guy"} said:</h3>

        <div>
          <em>What do you think is the best thing about your rubber duck?</em>
          <ItemsList list={best} />
        </div>

        <div>
          <em>What do you think is the worst thing about your rubber duck?</em>
          <ItemsList list={worst}/>
        </div>

        <p>
          <em>How would you rate your rubber ducks consistency?</em>
          <span className="answer__line">{consistency}</span>
        </p>

        <p>
          <em>How do you rate your rubber duck colour?</em>
          <span className="answer__line">{color}</span>
        </p>

        <p>
          <em>How would you rate your rubber ducks logo?</em>
          <span className="answer__line">{logo}</span>
        </p>

        <div>
          <em>How do you like spending time with your rubber duck?</em>
          <ItemsList list={time} />
        </div>

        <p>
          <em>What else have you got to say about your rubber duck?</em>
          <span className="answer__line">{review}</span>
        </p>
      </article>
    </li>
  );
}
