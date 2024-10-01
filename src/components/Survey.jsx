import { useState } from "react";
import AnswersList from "./AnswersList";

function Survey() {
  const [open, setOpen] = useState(false); //Ignore this state
  const [savedData, setSavedData] = useState([])
  const [editIndex, setEditIndex] = useState(null)
  const [surveyData, setSurveyData] = useState({
    color: '',
    swimming: false,
    bathing: false,
    chatting: false,
    noTime: false,
    review: '',
    username: '',
    email: ''
  })


  function handleSubmit(event) {
    event.preventDefault()
    if(editIndex !== null){
      const allData = [...savedData]
      allData[editIndex].swimming = document.getElementById("swimming").checked
      allData[editIndex].bathing = document.getElementById("bathing").checked
      allData[editIndex].chatting = document.getElementById("chatting").checked
      allData[editIndex].noTime = document.getElementById("noTime").checked
      allData[editIndex].review = document.getElementById("opinion-input").value
      allData[editIndex].username = document.getElementById("name-input").value
      allData[editIndex].email = document.getElementById("email-input").value
      setSavedData(allData)
      setEditIndex(null)
    }
    else{
      setSavedData(prevState => [...prevState, surveyData])
    }
    setSurveyData(
      {
        color: '',
        swimming: false,
        bathing: false,
        chatting: false,
        noTime: false,
        review: '',
        username: '',
        email: ''
      }
    )
  }

  function handleChange(event) {
    const inputName = event.target.name
    const inputValue = event.target.value
    const { checked } = event.target

    if (inputName === 'color') {
      setSurveyData({ ...surveyData, color: inputValue })
    }
    if (inputValue === 'swimming') {
      setSurveyData({ ...surveyData, swimming: checked })
    }
    if (inputValue === 'bathing') {
      setSurveyData({ ...surveyData, bathing: checked })
    }
    if (inputValue === 'chatting') {
      setSurveyData({ ...surveyData, chatting: checked })
    }
    if (inputValue === 'noTime') {
      setSurveyData({ ...surveyData, noTime: checked })
    }
    if (inputName === 'review') {
      setSurveyData({ ...surveyData, review: inputValue })
    }
    if (inputName === 'username') {
      setSurveyData({ ...surveyData, username: inputValue })
    }
    if (inputName === 'email') {
      setSurveyData({ ...surveyData, email: inputValue })
    }
  }

  function handleEdit(index) {
    

    setSurveyData(
      {
        color: savedData[index].color,
        swimming: savedData[index].swimming,
        bathing: savedData[index].bathing,
        chatting: savedData[index].chatting,
        noTime: savedData[index].noTime,
        review: savedData[index].review,
        username: savedData[index].username,
        email: savedData[index].email
      }
    )
    document.getElementById("swimming").checked = savedData[index].swimming
    document.getElementById("bathing").checked = savedData[index].bathing
    document.getElementById("chatting").checked = savedData[index].chatting
    document.getElementById("noTime").checked = savedData[index].noTime
    document.getElementById("opinion-input").value = savedData[index].review
    document.getElementById("name-input").value = savedData[index].username
    document.getElementById("email-input").value = savedData[index].email
    console.log(savedData[index].username)
    setEditIndex(index)
  }

  return (
    <main className="survey">
      <section className={`survey__list ${open ? "open" : ""}`}>
        <h2>Answers list</h2>
        {/* answers should go here */}
        <AnswersList answersList={savedData} handleEdit={handleEdit} />
      </section>
      <section className="survey__form">
        {/* a form should be here */}
        <form class="form" id="formId" onSubmit={handleSubmit}>
          <h2>Tell us what you think about your rubber duck!</h2>
          <div class="form__group radio">
            <h3>How do you rate your rubber duck colour?</h3>
            <ul id="color-input">
              <li>
                <input id="color-one" type="radio" name="color" value="1" onChange={handleChange} checked={surveyData.color === '1'} /><label
                  for="color-one"
                >1</label
                >
              </li>
              <li>
                <input id="color-two" type="radio" name="color" value="2" onChange={handleChange} checked={surveyData.color === '2'} /><label
                  for="color-two"
                >2</label
                >
              </li>
              <li>
                <input id="color-three" type="radio" name="color" value="3" onChange={handleChange} checked={surveyData.color === '3'} /><label
                  for="color-three"
                >3</label
                >
              </li>
              <li>
                <input id="color-four" type="radio" name="color" value="4" onChange={handleChange} checked={surveyData.color === '4'} /><label
                  for="color-four"
                >4</label
                >
              </li>
            </ul>
          </div>
          <div class="form__group">
            <h3>How do you like to spend time with your rubber duck</h3>
            <ul >
              <li>
                <label
                ><input
                    id="swimming"
                    name="spend-time"
                    type="checkbox"
                    value="swimming"
                    checked={surveyData.swimming}
                    onChange={handleChange}
                  />Swimming</label
                >
              </li>
              <li>
                <label
                ><input id="bathing" name="spend-time" type="checkbox" value="bathing" checked={surveyData.bathing} onChange={handleChange} />Bathing</label
                >
              </li>
              <li>
                <label
                ><input
                    id="chatting"
                    name="spend-time"
                    type="checkbox"
                    value="chatting"
                    checked={surveyData.chatting}
                    onChange={handleChange}
                  />Chatting</label
                >
              </li>
              <li>
                <label
                ><input id="noTime" name="spend-time" type="checkbox" value="noTime" checked={surveyData.noTime} onChange={handleChange} />I don't like to
                  spend time with it</label
                >
              </li>
            </ul>
          </div>
          <label
          >What else have you got to say about your rubber duck?<textarea
            id="opinion-input"
            name="review"
            cols="30"
            rows="10"
            value={surveyData.review}
            onChange={handleChange}
          ></textarea></label
          ><label
          >Put your name here (if you feel like it):<input
              id="name-input"
              type="text"
              name="username"
              value={surveyData.username}
              onChange={handleChange}
            /></label
          ><label
          >Leave us your email pretty please??<input
              id="email-input"
              type="email"
              name="email"
              value={surveyData.email}
              onChange={handleChange}
            /></label
          ><input class="form__submit" type="submit" value="Submit Survey!" />
        </form>
      </section>
    </main>
  );
}

export default Survey;
