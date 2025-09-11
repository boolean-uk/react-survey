import {useState} from "react";
import Form from "./Form.jsx";
import AnswersList from "./AnswersList.jsx";

function Survey() {
    const defaultData = {
        id: "",
        color: "",
        spendTime: "",
        review: "",
        username: "",
        email: "",
    };

    const [open, setOpen] = useState(false); //Ignore this state
    const [data, setData] = useState(defaultData);
    const [submitted, setSubmitted] = useState([]);

    const onSubmit = (event) => {
        event.preventDefault();

        if (data.id) {
            const existingIndex = submitted.findIndex(answer => answer.id === data.id)
            if (existingIndex > -1) {
                submitted[existingIndex] = data;
            } else console.error("Failed to save after editing");
        } else {
            let id = 1;
            if (submitted.length > 0) {
                const highest = submitted.reduce(function (prev, current) {
                    return (prev && prev.id > current.id) ? prev : current
                }).id;
                id = highest + 1;
            }
            console.log(id);
            data.id = id;

            submitted.push(data);
        }

        setSubmitted(submitted);
        setData(defaultData)
    }

    const onChange = (event) => {
        setData({...data, [event.target.name]: event.target.value});
    };

    const onEdit = (id) => {
        const toEdit = submitted.find(answer => answer.id === id);
        console.log(id + toEdit)
        setData(toEdit);
    }

    return (
        <main className="survey">
            <section className={`survey__list ${open ? "open" : ""}`}>
                <h2>Answers list</h2>
                <AnswersList submitted={submitted} edit={onEdit}/>
            </section>
            <section className="survey__form">
                <Form onSubmit={onSubmit} onChange={onChange} data={data}/>
            </section>
        </main>
    );
}

export default Survey;
