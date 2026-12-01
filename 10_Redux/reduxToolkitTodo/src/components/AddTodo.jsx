import React from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";
import { useState } from "react";

export default function AddTodo() {
  // add to do: cane be done to add via useDispathch () in a store
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    // dispatch uses reducers to change/store in store [add value to the store]
    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <form onSubmit={addTodoHandler} className="space-x-3 mt-12">
      <input
        type="text"
        className="bg-gray-800 border border-gray-700 focus:border-indigo-500 focus:ring-2 pl-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 pz-3 leading-8 transition-colors duration-200 ease-in-out"
        placeholder="Enter a todo.."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg"
      >
        Add Todo
      </button>
    </form>
  );
}
