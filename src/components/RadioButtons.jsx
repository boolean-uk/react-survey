/* eslint-disable react/prop-types */

export default function RadioButtons({name, handleChange, formValue}) {
    
    const listItems = []
    for (var i=1; i <= 4; i++) {
        listItems.push(
            <li key={i}>
                <input id={name + i} type="radio" name={name} value={i} checked={formValue === i.toString()} onChange={handleChange}/>
                <label htmlFor={name + i}>{i}</label>
            </li>)
    }
    return (
        <ul>
            {listItems}
        </ul>
    );
}