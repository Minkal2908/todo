import React, { useState } from 'react'
import { useTodo } from '../Contexts';

function TodoForm() {
    
    // individual todos ke liye state define kar rahe hain 
    const [todo, setTodo] = useState("")

    const {addTodo} = useTodo()

    const add = (e) => {
        e.preventDefault()
        if(!todo) return
        // addTodo(todo) // wrong b/c wahn addTodo ke andr todo to pass kar rahe hain no doubt but funtionalties iss tarah defined hai like spread operator bla bla to hame yahn whole todo obj with props pass karna hoga 
        // addTodo({id: Date.now(), todo:todo, completed: false}) // but Date.now() wahn likha hua hai to yahn add karne ki jarurat nhi hai, wahn na likhkr yahn bhi likh sakte hain like this jo abhi likha hua hai 
        // addTodo({todo:todo, completed: false}) // aur hame pata hai ki naye syntax ke acc agar field aur value ka name same hai to bss name likh sakte hain 
        addTodo({todo, completed: false})
        setTodo("")
    }

    return (
        <form onSubmit={add} className="flex">
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value={todo} // wiring bolte hain isko 
                onChange={(e) => setTodo(e.target.value)}
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm;