export default function Input({ id, onChange, type, value, name, className, checked }) {

  return(
    <>
      <input id={ id } onChange={ onChange } type={ type } value={ value } name={ name } className={ className } checked={ checked } />
    </>
  )

}
