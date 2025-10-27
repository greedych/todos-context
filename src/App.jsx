import './App.css'
import TodoForm from './components/todoForm'
import TodoList from './components/todoList'
import GlobalProvider from './components/globalProvider'

function App() {

  return (
   <GlobalProvider>
    <TodoForm />
    <TodoList />
   </GlobalProvider>
  )
}

export default App
