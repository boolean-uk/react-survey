/* eslint-disable react/prop-types */ 
function RadioButtons({ userData, setUserData }) {

    const handleChange = (event) => {
        const inputName = event.target.name;
        const inputValue = event.target.value;

        if (inputName === "color") {
            setUserData({ ...userData, color: inputValue });}
    };
    
    return (
      <>
        <h3>How do you rate your rubber duck colour?</h3>
        <ul>
          <li>
            <input
              id="color-one"
              type="radio"
              name="color"
              value="1"
              checked={userData.color === "1"}
              onChange={handleChange}
            />
            <label htmlFor="color-one">1</label>
          </li>
          <li>
            <input
              id="color-two"
              type="radio"
              name="color"
              value="2"
              checked={userData.color === "2"}
              onChange={handleChange}
            />
            <label htmlFor="color-two">2</label>
          </li>
          <li>
            <input
              id="color-three"
              type="radio"
              name="color"
              value="3"
              checked={userData.color === "3"}
              onChange={handleChange}
            />
            <label htmlFor="color-three">3</label>
          </li>
          <li>
            <input
              id="color-four"
              type="radio"
              name="color"
              value="4"
              checked={userData.color === "4"}
              onChange={handleChange}
            />
            <label htmlFor="color-four">4</label>
          </li>
        </ul>
      </>
    );
}

export default RadioButtons;