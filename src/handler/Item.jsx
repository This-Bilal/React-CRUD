import React, { useState } from 'react'

const Item = ({todo, onDelete, onUpdate}) => {
    const [isEditing, setIsEditing] = useState(false)
    const [newText, setNewText] = useState(todo.text)

    const handleEdit = () => {
        onUpdate(todo.id, newText)
        setIsEditing(false)
    }
  return (
    <li>
        {
            isEditing ? (
                <>
                <input type="text" value={newText} onChange={(e) => setNewText(e.target.value)}/>

                <button onClick={handleEdit}>Update</button>
                </>
            ) : (
                <>
                    <span>
                        {todo.text}
                    </span>
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                </>
            )
        }
        <button onClick={() => onDelete(todo.id)}>
            Delete
        </button>
    </li>
  )
}

export default Item