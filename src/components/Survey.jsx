import { useEffect, useState } from "react";
import Input from "./Input";
import TextArea from "./TextArea";
import AnswersList from "./AnswersList";
import { v4 as uuidv4 } from 'uuid'

function Survey() {
  const [remove, setRemove] = useState(null)
  const [edit, setEdit] = useState(null)
  const [open, setOpen] = useState(false); //Ignore this state
  const [answersList, setAnswersList] = useState([]) 
  const [formData, setFormData] = useState({
    id: uuidv4(),
    good_features: {
      yellow: false,
      squeaks: false,
      logo: false,
      big: false,
    },
    bad_features: {
      yellow: false,
      squeaks: false,
      logo: false,
      big: false,
    },
    consistency: "",
    colour: "",
    logo: "",
    spend_time: {
      swimming: false,
      bathing: false,
      chatting: false,
      not: false,
    },
    comment: "",
    email: "",
    name: "",
  })

  function resetForm(){
    let newForm = {
      id: uuidv4(),
      good_features: {
        yellow: false,
        squeaks: false,
        logo: false,
        big: false,
      },
      bad_features: {
        yellow: false,
        squeaks: false,
        logo: false,
        big: false,
      },
      consistency: "",
      colour: "",
      logo: "",
      spend_time: {
        swimming: false,
        bathing: false,
        chatting: false,
        not: false,
      },
      comment: "",
      email: "",
      name: "",
    }
    setFormData(newForm)
  }

  function onChange(e){
    let name = e.target.name
    let path = name.split(".")
    
    let newData = {...formData}
    
    let newVal = newData
    for(let i = 0; i < path.length-1; i++){
      newVal = newVal[path[i]]
    }

    if(e.target.type === "checkbox"){
      newVal[path[path.length - 1]] = e.target.checked
    } else {
      newVal[path[path.length - 1]] = e.target.value
    }

    setFormData(newData)

  }

  function onSubmit(e){
    e.preventDefault()

    if(edit === null){
      setAnswersList(prev => [...prev, formData])
      fetch("http://localhost:3000/answers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData),
      }).then((res) => {
        console.log("Created")
      }).catch((err) => {
        console.log(err)
      })
    } else {
      let index = answersList.findIndex((item) => item.id === edit.id)
      setAnswersList(prev => {
        const updatedList = [...prev];
        updatedList[index] = formData;

        fetch(`http://localhost:3000/answers/${formData.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData),
        }).then((res) => {
          console.log("Edited")
        }).catch((err) => {
          console.log(err)
        })

        return updatedList;
      });
      setEdit(null)
    }


    resetForm()
  }
  
  useEffect(() => {
    if(edit){
      setFormData(structuredClone(edit))
    }
  }, [edit])

  useEffect(() => {
    if(remove){
      fetch(`http://localhost:3000/answers/${remove.id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
      }).then((res) => {
        console.log("Removed")
      }).catch((err) => {
        console.log(err)
      })
      console.log(remove)
      setAnswersList(answersList.filter((item) => item.id != remove.id))
      setRemove(null)
    }
  }, [remove])

  useEffect(() => {
    fetch("http://localhost:3000/answers", {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      },
    }).then((res) => {
        return res.json()
      }).then((data) => {
        console.log()
        setAnswersList(data)
      }).catch((err) => {
        console.log(err)
      })
  }, [])

  return (
    <main className="survey">
      <section className={`survey__list ${open ? "open" : ""}`}>
        <h2>Answers list</h2>
        <AnswersList answersList={answersList} setRemove={ setRemove } setEdit={ setEdit } />
        {/* answers should go here */}
      </section>
      <section className="survey__form">        
        <form className="form" onSubmit={ onSubmit }>
          <h2>Tell us what you think about your rubber duck!</h2>
          <div className="form__group">
            <h3>What would you say are the best features of your rubber duck?</h3>
            <label>
              <Input onChange={onChange} checked={formData.good_features.yellow} type="checkbox" name="good_features.yellow" />
              It's yellow!
            </label>
            <label>
              <Input onChange={onChange} checked={formData.good_features.squeaks} type="checkbox" name="good_features.squeaks" />
              It squeaks!
            </label>
            <label>
              <Input onChange={onChange} checked={formData.good_features.logo} type="checkbox" name="good_features.logo" />
              It has a logo!
            </label>
            <label>
              <Input onChange={onChange} checked={formData.good_features.big} type="checkbox" name="good_features.big" />
              It's big!
            </label>
          </div>
          <div className="form__group">
            <h3>What would you say are the worst bits of your rubber duck?</h3>
            <label>
              <Input onChange={onChange} checked={formData.bad_features.yellow} type="checkbox" name="bad_features.yellow" />
              It's yellow!
            </label>
            <label>
              <Input onChange={onChange} checked={formData.bad_features.squeaks} type="checkbox" name="bad_features.squeaks" />
              It squeaks!
            </label>
            <label>
              <Input onChange={onChange} checked={formData.bad_features.logo} type="checkbox" name="bad_features.logo" />
              It has a logo!
            </label>
            <label>
              <Input onChange={onChange} checked={formData.bad_features.big} type="checkbox" name="bad_features.big" />
              It's big!
            </label>
          </div>

          <div className="form__group radio">
            <h3>How do you rate your rubber duck consistency?</h3>
            <ul>
              <li>
                <Input id="const-one" onChange={onChange} type="radio" name="consistency" value="1" checked={formData.consistency === "1"} />
                <label htmlFor="const-one">
                  1
                </label>
              </li>
              <li>
                <Input id="const-two" onChange={onChange} type="radio" name="consistency" value="2" checked={formData.consistency === "2"} />
                <label htmlFor="const-two">
                  2
                </label>
              </li>
              <li>
                <Input id="const-three" onChange={onChange} type="radio" name="consistency" value="3" checked={formData.consistency === "3"}/>
                <label htmlFor="const-three">
                  3
                </label>
              </li>
              <li>
                <Input id="const-four" onChange={onChange} type="radio" name="consistency" value="4" checked={formData.consistency === "4"}/>
                <label htmlFor="const-four">
                  4
                </label>
              </li>
            </ul>
            {/* Radio inputs go here */}
          </div>
          <div className="form__group radio">
            <h3>How do you rate your rubber duck colour?</h3>
              <ul>
                <li>
                  <Input id="color-one" onChange={onChange} type="radio" name="colour" value="1" checked={formData.colour === "1"} />
                  <label htmlFor="color-one">
                    1
                  </label>
                </li>
                <li>
                  <Input id="color-two" onChange={onChange} type="radio" name="colour" value="2" checked={formData.colour === "2"} />
                  <label htmlFor="color-two">
                    2
                  </label>
                </li>
                <li>
                  <Input id="color-three" onChange={onChange} type="radio" name="colour" value="3" checked={formData.colour === "3"} />
                  <label htmlFor="color-three">
                    3
                  </label>
                </li>
                <li>
                  <Input id="color-four" onChange={onChange} type="radio" name="colour" value="4" checked={formData.colour === "4"} />
                  <label htmlFor="color-four">
                    4
                  </label>
                </li>
              </ul>
            {/* Radio inputs go here */}
          </div>
          <div className="form__group radio">
            <ul>
              <h3>How do you rate your rubber duck logo?</h3>
              <li>
                <Input id="logo-one" onChange={onChange} type="radio" name="logo" value="1" checked={formData.logo === "1"} />
                <label htmlFor="logo-one">
                  1
                </label>
              </li>
              <li>
                <Input id="logo-two" onChange={onChange} type="radio" name="logo" value="2" checked={formData.logo === "2"} />
                <label htmlFor="logo-two">
                  2
                </label>
              </li>
              <li>
                <Input id="logo-three" onChange={onChange} type="radio" name="logo" value="3" checked={formData.logo === "3"} />
                <label htmlFor="logo-three">
                  3
                </label>
              </li>
              <li>
                <Input id="logo-four" onChange={onChange} type="radio" name="logo" value="4" checked={formData.logo === "4"} />
                <label htmlFor="logo-four">
                  4
                </label>
              </li>
              {/* Radio inputs go here */}
            </ul>
          </div>
          <div className="form__group">
            <h3>How do you like to spend time with your rubber duck</h3>
            <label>
              <Input onChange={onChange} checked={formData.spend_time.swimming} type="checkbox" name="spend_time.swimming" />
              Swimming
            </label>
            <label>
              <Input onChange={onChange} checked={formData.spend_time.bathing} type="checkbox" name="spend_time.bathing" />
              Bathing
            </label>
            <label>
              <Input onChange={onChange} checked={formData.spend_time.chatting} type="checkbox" name="spend_time.chatting" />
              Chatting
            </label>
            <label>
              <Input onChange={onChange} checked={formData.spend_time.not} type="checkbox" name="spend_time.not" />
              I don't like to spend time with it
            </label>
          </div>
          <label
            >What else have you got to say about your rubber duck?<TextArea
              name="comment"
              cols="30"
              rows="10"
              onChange={onChange}
              value={formData.comment}
            /></label
          ><label
            >Put your name here (if you feel like it):<Input
              type="text"
              name="name"
              onChange={onChange}
              value={formData.name}
              /></label
          ><label
            >Leave us your email pretty please??<Input
              onChange={onChange}              
              type="email"
              name="email"
              value={formData.email}
              /></label
          ><Input className="form__submit" type="submit" value="Submit Survey!" />
        </form>

      </section>
    </main>
  );
}

export default Survey;
