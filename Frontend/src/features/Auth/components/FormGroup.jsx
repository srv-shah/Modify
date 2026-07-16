import React from 'react'

const FormGroup = (props) => {
  return (
    <div className="form-group">
        <label htmlFor={props.label}> {props.label} </label>
        <input
            value={props.value}
            onChange={props.onChange}
            type="text" id={props.label} name={props.label} placeholder={props.placeholder} required />
    </div>
  )
}

export default FormGroup