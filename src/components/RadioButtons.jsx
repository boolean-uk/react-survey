/* eslint-disable react/prop-types */ 

function RadioButtons({ userData, setUserData }) {

    function handleChange(event) {
        const inputName = event.target.name;
        const inputValue = event.target.value;

        if (inputName === "colour") {
            setUserData({ ...userData, colour: inputValue })
        }
    }

    return (
        <>
        <li>
            <input 
                onChange={handleChange}
                id="color-one" 
                type="radio" 
                name="color" 
                value="1" 
            /><label
            htmlFor="color-one"
            >1</label>
        </li>
        <li>
            <input 
                onChange={handleChange}
                id="color-two" 
                type="radio" 
                name="color" 
                value="2" 
            /><label
            htmlFor="color-two"
            >2</label>
        </li>
        <li>
            <input 
                onChange={handleChange}
                id="color-three" 
                type="radio" 
                name="color" 
                value="3" 
            /><label
            htmlFor="color-three"
            >3</label>
        </li>
        <li>
            <input 
                onChange={handleChange}
                id="color-four" 
                type="radio" 
                name="color" 
                value="4" 
            /><label
            htmlFor="color-four"
            >4</label>
        </li>
        </>
    );
}

export default RadioButtons;