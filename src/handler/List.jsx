import React from 'react'
import Form from './Form'
import Item from './Item'

const List = ({todos, onDelete, onUpdate}) => {
  return (
    <ul>
        {todos.map((todo) => (
            <Item
            key={todo.id}
            todo={todo}
            onDelete={onDelete}
            onUpdate={onUpdate}
            />
        ))}
    </ul>
  )
}

export default List