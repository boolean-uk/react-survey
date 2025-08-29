import AnswersItem from "./AnswersItem";

export default function AnswersList(props) {

  const { answersList, setEdit, setRemove } = props;

  return (
    <ul>
      {answersList.map((answerItem, i) => (
        <AnswersItem answerItem={answerItem} setRemove={ setRemove } setEdit={ setEdit } key={i} />
      ))}
    </ul>
  );
}
