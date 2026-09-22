export default function CheckBoxFormGeneric({header, name, optionsBox, checkBox, setCheckBox}){
	return(
	<div className="form__group">
    <h3>{header}</h3>
    <ul>
      {optionsBox.map((opt, index) => {
        return(
          <li key={index}>
            <label>
            <input
              name={name}
              type="checkbox"
              value={opt.value}
              checked={checkBox.includes(opt.value)}
              onChange={setCheckBox}
            />
            {opt.label}
            </label>
          </li>
        );
      })}
    </ul>
  </div>
	)

}
