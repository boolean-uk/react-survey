// Components don't need to be separeted into individual files
// Here we have a smaller component that helps compose the AnswersItem below

const answersSet = {
  swimming: "Swimming",
  bathing: "Bathing",
  chatting: "Chatting",
  noTime: "I don't like to spend time with it"
};

function ItemsList({ list }) {
  if (!list || list.length === 0) {
    return <span className="answer__line">—</span>;
  }

  return (
    <ul>
      {list.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function AnswersItem({
  answerItem: { username, best, worst, consistancy, colour, logo, time, whatElse }
}) {
  return (
    <li>
      <article className="answer">
        <h3>{username || "Anon"} said:</h3>

        <div>
          <em>Best features:</em>
          <ItemsList list={best} />
        </div>

        <div>
          <em>Worst bits:</em>
          <ItemsList list={worst} />
        </div>

        <p>
          <em>Consistency rating:</em>
          <span className="answer__line">{consistancy || "—"}</span>
        </p>

        <p>
          <em>Colour rating:</em>
          <span className="answer__line">{colour || "—"}</span>
        </p>

        <p>
          <em>Logo rating:</em>
          <span className="answer__line">{logo || "—"}</span>
        </p>

        <div>
          <em>How they like to spend time with their rubber duck:</em>
          <ItemsList list={time} />
        </div>

        <p>
          <em>What else they had to say:</em>
          <span className="answer__line">{whatElse || "—"}</span>
        </p>
      </article>
    </li>
  );
}
