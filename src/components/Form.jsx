/* eslint-disable react/prop-types */ 

import { useState } from "react";
import RadioButtons from './RadioButtons';
import Checkboxes from './Checkboxes';

function Form({ onSubmitAnswer }) {

    const [userData, setUserData] = useState({
        colour: "",
        timeSpent: [],
        review: "",
        username: "",
        email: "",
    });

    function handleChange(event) {
        const inputName = event.target.name;
        const inputValue = event.target.value;
        //const inputType = event.target.type;

        if (inputName === "username") {
        setUserData({ ...userData, username: inputValue });
        }

        if (inputName === "colour") {
        setUserData({ ...userData, colour: inputValue });
        }

        if (inputName === "timeSpent") {
        setUserData({ ...userData, timeSpent: inputValue });
        }

        if (inputName === "review") {
        setUserData({ ...userData, review: inputValue });
        }
        if (inputName === "email") {
        setUserData({ ...userData, email: inputValue });
        }
    }

    function handleSubmit(event) {
        event.preventDefault()

        console.log("submitted: ", userData);

        if (onSubmitAnswer) {
            onSubmitAnswer(userData);
        }

        setUserData({
            colour: "",
            timeSpent: [],
            review: "",
            username: "",
            email: "",
        });
    }

    return (
        <>
        <form className="form" onSubmit={handleSubmit}>
            <h2>Tell us what you think about your rubber duck!</h2>
            <div className="form__group radio">
                <h3>How do you rate your rubber duck colour?</h3>


                    <RadioButtons
                        userData={userData}
                        setUserData={setUserData}
                    />


                <button className="radio-buttons"></button>
            </div>
            <div className="form__group">
                <h3>How do you like to spend time with your rubber duck</h3>


                    <Checkboxes 
                        userData={userData}
                        setUserData={setUserData}
                    />


                <button className="checkboxes"></button>
            </div>
            <label>What else have you got to say about your rubber duck?<textarea
                onChange={handleChange}
                name="review"
                cols="30"
                rows="10"
                value={userData.review}
                ></textarea></label><label
                >Put your name here (if you feel like it):<input
                onChange={handleChange}
                type="text"
                name="username"
                value={userData.username}
                /></label><label>Leave us your email pretty please??<input
                onChange={handleChange}
                type="email"
                name="email"
                value={userData.email}
                /></label>
                <input 
                    className="form__submit" 
                    type="submit"
                    value="Submit Survey!" />
            </form>

        </>
    );
}

export default Form;