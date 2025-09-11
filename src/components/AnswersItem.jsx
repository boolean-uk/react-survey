// Components don't need to be separeted into individual files
// Here we have a smaller component that helps compose the AnswersItem below

const answersSet = {
    swimming: "Swimming",
    bathing: "Bathing",
    chatting: "Chatting",
    noTime: "I don't like to spend time with it"
};

// This is the main component being exported from this file
export default function AnswersItem(props) {
    const {color, spendTime, review, username} = props.answerItem;

    return (
        <li>
            <article className="answer">
                <h3>{username || "Anon"} said:</h3>
                <p>
                    <em>How do you rate your rubber duck colour?</em>
                    <span className="answer__line">{color}</span>
                </p>
                <p>
                    <em>How do you like to spend time with your rubber duck?</em>
                    <span className="answer__line">{spendTime}</span>
                </p>
                <p>
                    <em>What else have you got to say about your rubber duck?</em>
                    <span className="answer__line">{review}</span>
                </p>
            </article>
        </li>
    );
}
