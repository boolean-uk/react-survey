import Checkbox from "./Checkbox.jsx";

function Checkboxes(props) {
    
    const {onChange, data} = props;
    
    return (
        <ul>
            <Checkbox
                name={"spendTime"}
                value={"swimming"}
                onChange={onChange}
                checked={data.spendTime}
                display={"Swimming"}
            />
            <Checkbox 
                name={"spendTime"} 
                value={"bathing"}
                onChange={onChange}
                checked={data.spendTime}
                display={"Bathing"}
            />
            <Checkbox
                name={"spendTime"}
                value={"chatting"}
                onChange={onChange}
                checked={data.spendTime}
                display={"Chatting"}
            />
            <Checkbox
                name={"spendTime"}
                value={"noTime"}
                onChange={onChange}
                checked={data.spendTime}
                display={"I don't like to spend time with it"}
            />
        </ul>

    );
}

export default Checkboxes;