import React, { useState } from "react";
import { UseTodo } from "../Context/Context";
function TodoItem({ todo , activeTodoId,setActiveTodoId }) {

  const { updateTodo, deleteTodo, toggleComplete } = UseTodo()
  const [isTodoEditable, setIsTodoEditable] = useState(false)
  const [todoMsg, setTodoMsg] = useState(todo.todo)

  const editTodo = (id) => {
    updateTodo(todo.id, { ...todo, todo: todoMsg  })
    setIsTodoEditable(false)
  }

  const toggleCompleted  = ()=>{ 
    toggleComplete(todo.id)
  }
  
  return (
    <div
      onClick={()=>setActiveTodoId(todo.id)}
      className={`${activeTodoId === todo.id ? "scale-105 z-10" :""} flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300 text-black min-h-0 items-start flex-wrap ${todo.checked ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"}`}
    >
      
      <input
        type="checkbox"
        className="cursor-pointer"
        checked={todo.checked}
        onChange={toggleCompleted}
      />
      <textarea
        className={`border outline-none w-full bg-transparent rounded-lg ${isTodoEditable ? "border-black/10 px-2" : "border-transparent"} ${todo.checked ? "line-through" : ""}`}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
        rows={1}
        style={{ minHeight: '2.5rem', width: '100%', height: 'auto', overflowWrap: 'break-word', wordBreak: 'break-word', whiteSpace: 'pre-line' }}
      />
      {/* Edit, Save Button */}
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
        onClick={() => {
          if (todo.checked) return;

          if (isTodoEditable) {
            editTodo();
          } else setIsTodoEditable((prev) => !prev);
        }}
        disabled={todo.checked}
      >
        {isTodoEditable ? "📁" : "✏️"}
      </button>
      {/* Delete Todo Button */}
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
        onClick={() => deleteTodo(todo.id)}
      >
        ❌
      </button>
    </div>
  );
}

export default TodoItem;
