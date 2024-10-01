import AnswersItem from "./AnswersItem";

export default function AnswersList({answersList, handleEdit, answerCount}) {
  return (
    <ul>
      {answersList.map((answerItem, i) => (
        <AnswersItem answerItem={answerItem} index={i} handleEdit={handleEdit} key={i} />
      ))}
    </ul>
  );
}
