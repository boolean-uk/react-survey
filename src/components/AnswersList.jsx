import AnswersItem from "./AnswersItem";

export default function AnswersList(props) {
  const { submitted, edit } = props;

  return (
    <ul>
      {submitted.map((answerItem, i) => (
        <AnswersItem answerItem={answerItem} edit={() =>{
          edit(answerItem.id)
        }} key={i} />
      ))}
    </ul>
  );
}
