import React, { useEffect, useState } from 'react'
import { createTodo, getTodo } from './Util/Storage'
import Form from './handler/Form'
import List from './handler/List'

const App = () => {
  const [todos, setTodos] = useState([])

  useEffect(() => {
    const storedTodos = getTodo()
    setTodos(storedTodos)
  }, [])

  const addTodo = (text) => {
    const newTodo = [
      ...todos, {
        id: Date.now(),
        text
      }
    ]
    setTodos(newTodo)
    createTodo(newTodo)
  }

  const updateTodo = (id, newText) => {
    const updatedItem = todos.map((todo) => todo.id === id ? {...todo, text: newText} : todo) 
    setTodos(updatedItem)
  }

  const deleteTodo = (id) => {
    const deletedItem = todos.filter(todo => todo.id !== id)
    setTodos(deletedItem)
  }
  return (
    <div className='app'>
      <h1>Todo App</h1>

      <Form onAdd={addTodo}/>

      <List
      todos={todos}
      onDelete={deleteTodo}
      onUpdate={updateTodo}
      />
    </div>
  )
}

export default App