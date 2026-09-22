const OPTIONS = [
	{ value: "1", label: "1" },
	{ value: "2", label: "2" },
	{ value: "3", label: "3" },
	{ value: "4", label: "4" },
]

export default function RadioFormGeneric({header, name, radio, setRadio}){
	return(
	<div className="form__group radio">
            <h3>{header}</h3>

            <ul>
		{OPTIONS.map((opt) => {
		  const id = `${name}-${opt.value}`;
		  return (
		    <li key={opt.value}>
		      <input
			id={id}
			type="radio"
			name={name}
			value={opt.value}
			checked={radio === opt.value}
			onChange={setRadio}
		      />
		      <label htmlFor={id}>{opt.label}</label>
		    </li>
		  );
		})}
	    </ul>
        </div>

	)
}
