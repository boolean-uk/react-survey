import React from 'react';

function Checkbox(props) {
    const {name, value, onChange, checked, display} = props;
    
    return (
        <li>
            <label
            ><input
                name={name}
                type="checkbox"
                value={value}
                onChange={onChange}
                checked={checked === value}
            />{display}</label
            >
        </li>
    );
}

export default Checkbox;