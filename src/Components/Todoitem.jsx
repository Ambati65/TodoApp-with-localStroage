import { useTodo } from '../Contexts/TodoContext';
import { useState } from 'react';


function Todoitem({todo}) {
    const [editing,setEditing]=useState(false);
    const [text,setText]=useState(todo.todo);
    const {updateTodo,deleteTodo,toggleComplete}=useTodo();

    const editTodo =()=>{
        updateTodo(todo.id,{...todo, todo:text});
        setEditing(false);
    }

    const toggleCompleted=()=>{
        toggleComplete(todo.id);
    }

    return (
         <div
            className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
                todo.complete ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
            }`}
        >
            <input
                type="checkbox"
                className="cursor-pointer"
                checked={todo.complete}
                onChange={toggleCompleted}
            />
            <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg ${
                    editing ? "border-black/10 px-2" : "border-transparent"
                } ${todo.complete ? "line-through" : ""}`}
                value={text}
                onChange={(e) => setText(e.target.value)}
                readOnly={!editing}
            />
            {/* Edit, Save Button */}
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
                onClick={() => {
                    if (todo.complete) return;

                    if (editing) {
                        editTodo();
                    } else setEditing((prev) => !prev);
                }}
                disabled={todo.complete}
            >
                {editing ? "📁" : "✏️"}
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

export default Todoitem;


