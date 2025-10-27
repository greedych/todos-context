import { useState } from "react"
import TodoContext from "../../Context/todoContext"


function GlobalProvider({children}) {

 const [todos, setTodos] = useState([
    {
      title: "feed cat",
      id: Math.random()
    },
    {
      title: "feed dog",
      id: Math.random()
    },
    {
      title: "learn eng",
      id: Math.random()
    },
  ])


  return(
    <TodoContext.Provider 
      value={{todos, setTodos}}
    >
      {children}    
    </TodoContext.Provider>
  )
}

export default GlobalProvider