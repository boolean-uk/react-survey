/* eslint-disable react/prop-types */ 

function Checkboxes({ userData, setUserData }) {

    function handleChange (event) {
        const inputChecked = event.target.checked;
        const inputValue = event.target.value;
        const { timeSpent } = userData;
        //const inputType = event.target.type;

        if (inputChecked) {
            setUserData({ ...userData, timeSpent: [ ...timeSpent, inputValue ] })
        }
        else {
            setUserData({ ...userData, timeSpent: timeSpent.filter(
                (e) => e !== inputValue
            ) })
        }
    }

    return (
        <>
        <li>
            <label><input
                onChange={handleChange}
                name="spend-time"
                type="checkbox"
                value={"swimming"}
            />Swimming</label>
        </li>
        <li>
            <label><input 
                onChange={handleChange}
                name="spend-time" 
                type="checkbox" 
                value="bathing" 
            />Bathing</label>
        </li>
        <li>
            <label><input
                onChange={handleChange}
                name="spend-time"
                type="checkbox"
                value="chatting"
            />Chatting</label>
        </li>
        <li>
            <label><input 
                onChange={handleChange}
                name="spend-time"
                type="checkbox" 
                value="noTime" 
            />I don&#39;t like to spend time with it</label>
        </li>
    </>
    );
}

export default Checkboxes;