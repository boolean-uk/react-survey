import AnswersItem from "./AnswersItem";

export default function AnswersList(props) {

  const { answersList, setEdit } = props;

  return (
    <ul>
      {answersList.map((answerItem, i) => (
        <AnswersItem answerItem={answerItem} setEdit={ setEdit } key={i} />
      ))}
    </ul>
  );
}
