import React, { useState } from 'react'

const Form = ({onAdd}) => {

    const [text, setText] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!text.trim()) return;
        onAdd(text)
        setText('')
    }
  return (
    <form onSubmit={handleSubmit}>
        <input type="text" value={text} placeholder='Add Todo' onChange={(e) => setText(e.target.value)}/>
        <button type='button'>Add</button>
    </form>
  )
}

export default Form