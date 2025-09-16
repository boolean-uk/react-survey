import AnswersItem from "./AnswersItem";
import PropTypes from "prop-types";

export default function AnswersList({ answersList, onEdit, onDelete }) {
  return (
    <ul>
      {answersList.map((answerItem) => (
        <AnswersItem
          answerItem={answerItem}
          key={answerItem.id}
          onEdit={() => onEdit(answerItem.id)}
          onDelete={() => onDelete(answerItem.id)}
        />
      ))}
    </ul>
  );
}

AnswersList.propTypes = {
  answersList: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
