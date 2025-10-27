import { useContext, useState } from "react"
import TodoContext from "../../Context/todoContext"


function TodoForm() {

  const {todos, setTodos} = useContext(TodoContext)

  const [titleOfTodo, setTitleOfTodo]= useState('')

  const saveTodo = (e) => {
    e.preventDefault()

    setTodos([...todos, {title: titleOfTodo, id: Math.random()}])
  }

  return (
    <form onSubmit={saveTodo}>
      <h1>todo form</h1>
      <input type="text"  value={titleOfTodo} onChange={(e) => setTitleOfTodo(e.target.value)}/>
      <input type="submit" />
    </form>
  )
}

export default TodoForm