import {useState} from "react";
import Form from "./Form.jsx";

function Survey() {
    const defaultData = {
        color: "",
        spendTime: "",
        review: "",
        username: "",
        email: "",
    };

    const [open, setOpen] = useState(false); //Ignore this state
    const [data, setData] = useState(defaultData);

    const onSubmit = (event) => {
        event.preventDefault();
        console.log(data)
        setData(defaultData)
    }

    const onChange = (event) => {
        setData({...data, [event.target.name]: event.target.value});
    };

    return (
        <main className="survey">
            <section className={`survey__list ${open ? "open" : ""}`}>
                <h2>Answers list</h2>
                {/* answers should go here */}
            </section>
            <section className="survey__form">
                <Form onSubmit={onSubmit} onChange={onChange} data={data}/>
            </section>
        </main>
    );
}

export default Survey;
