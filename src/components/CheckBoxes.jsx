/* eslint-disable react/prop-types */ 
function CheckBoxes ({userData, setUserData}) {
    
    const handleChange = (event) => {
        const inputValue = event.target.value;
        const inputChecked = event.target.checked;
        const { timespent } = userData;

        if (inputChecked) {
            setUserData({
                ...userData,
                timespent: [...timespent, inputValue]
            })
        }

        else {
            setUserData({
                ...userData,
                timespent: timespent.filter(
                    (e) => e !== inputValue
                )
            })
        }

        console.log(`${inputValue} is ${inputChecked}`);
    };
    
    return (
        <>
        <h3>How do you like to spend time with your rubber duck</h3>
                <ul>
                    <li>
                        <label>
                            <input
                                name="spend-time"
                                type="checkbox"
                                value="swimming"
                                onChange={handleChange}
                                />
                            Swimming
                        </label>
                    </li>
                    <li>
                        <label>
                            <input 
                                name="spend-time" 
                                type="checkbox" 
                                value="bathing"
                                onChange={handleChange}
                                />
                            Bathing
                        </label>
                    </li>
                    <li>
                        <label>
                            <input
                                name="spend-time"
                                type="checkbox"
                                value="chatting"
                                onChange={handleChange}
                            />
                            Chatting
                        </label>
                    </li>
                    <li>
                        <label>
                            <input 
                                name="spend-time" 
                                type="checkbox" 
                                value="noTime" 
                                onChange={handleChange}
                            />
                            I dont like to spend time with it 
                        </label>
                    </li>
                </ul>
        </>
    )
}

export default CheckBoxes;