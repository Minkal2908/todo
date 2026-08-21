import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos: [
        {
            id: 1,
            todo: "Todo Msg",
            completed: false,
        }
    ],
    // addTodo ko work karne ke liye todos variable ke array ki jo todo property hai wo pass karna hoga 
    addTodo: (todo) => {}, 
    // updateTodo ko work karne ke liye todos variable ke array ki jo todo aur id property hai wo pass karna hoga
    updateTodo: (id, todo) => {},
    // deleteTodo ko work karne ke liye todos variable ke array ki jo id property hai wo pass karna hoga
    deleteTodo: (id) => {},
    // toggleTodo ko work karne ke liye todos variable ke array ki jo id property hai wo pass karna hoga
    toggleComplete: (id) => {}
})

// VVI POINT => ultimately hame useContext chahiye hoto diff components mein use karne ke liye jo ki useTodo hook ke roop mein export kara diya hai yahn se ab jab bhi useContext ka use aayega (b/c useContext ke pass hin saara content hai) to hmm useTodo ka use karenge b/c useTodo hin exported hai jaise TodoForm mein use aaya hai line 9 mein 
export const useTodo = () => {
    return useContext(TodoContext)
}

export const TodoProvider = TodoContext.Provider

