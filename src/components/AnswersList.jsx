import AnswersItem from "./AnswersItem";

export default function AnswersList(props) {
  console.log("Inside AnswersList: ", props);

  const { answersList } = props;
  const { setFormData } = props;
  const { setAnswersIndex } = props;
  const { setAnswersList } = props;
  const { answersIndex } = props;

  return (
    <ul>
      {answersList.map((answerItem, i) => (
        <AnswersItem answerItem={answerItem} setFormData={setFormData} setAnswersIndex={setAnswersIndex}
        setAnswersList={setAnswersList} answersIndex={answersIndex} answersList={answersList} index={i} key={i} />
      ))}
    </ul>
  );
}
