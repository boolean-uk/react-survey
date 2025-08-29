import { useState } from "react";
import CheckBoxes from "./CheckBoxes";
import RadioButtons from "./RadioButtons";

function Form() {

    const [userData, setUserData] = useState({
        color: "",
        timespent: [],
        review: "",
        username: "",
        email: ""
    });

    const handleChange = (event) => {
        const inputName = event.target.name;
        const inputValue = event.target.value;
        //const inputType = event.target.type;

        if (inputName === "review") {
            setUserData({...userData, review: inputValue});
        }

        if (inputName === "username") {
            setUserData({...userData, username: inputValue});
        }

        if (inputName === "email") {
            setUserData({...userData, email: inputValue});
        }
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        console.log("Submitted: ", userData)
        setUserData({
            color: "",
            timespent: [],
            review: "",
            username: "",
            email: ""
        })
    }

    return (
        <form className = "form">
        <h2>Tell us what you think about your rubber duck!</h2>
            <div className="form__group radio">
                <RadioButtons userData={userData} setUserData={setUserData}/>
            </div>

            <div className = "form__group">
                <CheckBoxes userData={userData} setUserData={setUserData} />
            </div>

            <label>What else have you got to say about your rubber duck?
                <textarea
                    name="review"
                    cols="30"
                    rows="10"
                    onChange={handleChange}
                    value = {userData.review}>
                </textarea>
            </label>

            <label>Put your name here (if you feel like it):
                <input
                    type="text"
                    name="username"
                    onChange={handleChange}
                    value = {userData.username}
                />
            </label>

            <label>Leave us your email pretty please??
                <input
                    type="email"
                    name="email"
                    onChange={handleChange}
                    value = {userData.email}
                />
            </label>
            
            <input className="form__submit" type="submit" value="Submit Survey!" onClick={handleSubmit}/>
        </form>
    )
}

export default Form;