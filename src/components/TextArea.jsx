export default function TextArea({ value, onChange, name, cols, rows }){

  return(
    <>
      <textarea onChange={ onChange } value={ value } name={ name } cols={ cols } rows={ rows }/>
    </>
  )

}
