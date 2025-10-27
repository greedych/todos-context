
function TodoItem({todo}) {

  return(
   <li>
    <p>
      {todo.title}
    </p>
     <p>
      {todo.id}
    </p>
  </li>
  )
}

export default TodoItem