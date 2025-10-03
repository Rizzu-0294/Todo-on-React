import { createContext, useContext } from "react";

export const Context = createContext({
    // this todo is nothing but a template of my todo 
    todo: [
        {
            id: 1,
            todo: "todo msg",
            checked: false
        },
    ],
    addTodo: (todo) => { },
    updateTodo: (id, todo) => { },
    deleteTodo: (id) => { },
    toggleComplete:(id)=> {}
})

export const UseTodo = () => {
    return useContext(Context)
}

export const TodoProvider = Context.Provider;