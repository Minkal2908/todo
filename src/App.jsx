import { useEffect, useState } from "react"
import {TodoProvider} from "./Contexts"
import { TodoForm, TodoItem } from "./Components"

function App() {

  const [todos, setTodos] = useState([])

  // step 2 => functionalaties define karo with same naming like wahn addTodo hai to yahn bhi yhi hona chahiye
  const addTodo = (todo) => {
    // setTodos(todo) // isko likhne se puraani saari values delete ho jaayengi todos jo ki ham nhi chahte isiliye hame puraani state ka access chaiye ki pahle kitne todos the isiliye ham jo interview wali video mein sikhe the like setTodos((prev) => prev+1) jismein hame previous array ki access bhi mil jaata hai as prev
    setTodos((prev) => [{id: Date.now(), ...todo}, ...prev]) // or setTodos((prev) => [...prev, {id: Date.now(), ...todo}]) -> iss todo push_back() hogi like last mein jaakr add ho jaayegi aur pichle wale jo uncommented hai usse push_front() hogi like sabse pahle line mein add hogi todo ya kah sakte hain ki array ke front mein push hogi 

  }

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)))
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const toggleComplete = (id) => {
    // console.log(id)
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed} : prevTodo))
  }

  // last step i.e local storage wala part 
  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"));
    // check for that todos exist or not (b/c todos mein koi value hai hi nhi aur set karenge to application crash ho jaayegi) and if exist their length is greater than 0 or not (b/c agar empty hai to phir set karne ka koi matlb nhi banta b/c empty to pahle bhi tha)
    if(todos && todos.length > 0) {
      setTodos(todos)
    }
  }, [])

  // 28-34 jo line ka code local storage wale part mein wo to bss todos load karne ke liye hai agr pahle se local storage mein todos hain to 
  // but hm manually todos banyenge to usko bhi to local storage ke andr add karana hoga uske liye following steps
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])



  return (
    // pahle saari values extrat karlo yahn like TodoProvider kya provide karega wo sab likho value={{}} ke andar 
    // then upar jaakr saari functionalaties define karo => step 1 hai ye i.e pahle wrapping karo TodoProvider se
    <TodoProvider value={{todos, addTodo, updateTodo, deleteTodo, toggleComplete}} > 
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
            <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
            <div className="mb-4">
                {/* Todo form goes here */} 
                <TodoForm />
            </div>
            <div className="flex flex-wrap gap-y-3">
                {/*Loop and Add TodoItem here */}
                {todos.map((todo) => (
                  <div key={todo.id} className="w-full">
                    <TodoItem todo={todo} />
                  </div>
                ))}
            </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App