import PropTypes from "prop-types";
import AnswersItem from "./AnswersItem";

export default function AnswersList({ answersList, onEdit, onDelete }) {
  console.log("AnswersList Props:", answersList);
  return (
    <ul>
      {answersList.map((answerItem, index) => (
        <AnswersItem
          key={index}
          answerItem={answerItem}
          onEdit={() => onEdit(index)}
          onDelete={() => onDelete(index)}
        />
      ))}
    </ul>
  );
}

AnswersList.propTypes = {
  answersList: PropTypes.arrayOf(
    PropTypes.shape({
      username: PropTypes.string,
      colour: PropTypes.string,
      timeSpent: PropTypes.arrayOf(PropTypes.string),
      review: PropTypes.string,
    })
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
