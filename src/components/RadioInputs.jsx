import React from 'react';

function RadioInputs(props) {
    const {onChange} = props;

    return (
        <ul>
            <li>
                <input 
                    id="color-one" 
                    type="radio" 
                    name="color" 
                    value="1"
                    onChange={onChange}
                /><label
                htmlFor="color-one"
            >1</label
            >
            </li>
            <li>
                <input 
                    id="color-two" 
                    type="radio" 
                    name="color" 
                    value="2"
                    onChange={onChange}
                /><label
                htmlFor="color-two"
            >2</label
            >
            </li>
            <li>
                <input
                    id="color-three"
                    type="radio"
                    name="color"
                    value="3"
                    onChange={onChange}
                /><label
                htmlFor="color-three"
            >3</label
            >
            </li>
            <li>
                <input
                    id="color-four"
                    type="radio"
                    name="color"
                    value="4"
                    onChange={onChange}
                /><label
                htmlFor="color-four"
            >4</label
            >
            </li>
        </ul>
    );
}

export default RadioInputs;