/* eslint-disable react/prop-types */

export default function Checkboxes({name, formValue, handleChange, options, optionNames}){
    
    const listItems = []
    for (var i=0; i < options.length; i++) {
        listItems.push(
            <li key={i}>
                <label>
                    <input name={name} type="checkbox" value={optionNames[i]} checked={formValue[optionNames[i]]} onChange={handleChange}/>
                    {options[i]}
                </label>
            </li>)
    }
    return (
        <ul>
            {listItems}
        </ul>
    );
}