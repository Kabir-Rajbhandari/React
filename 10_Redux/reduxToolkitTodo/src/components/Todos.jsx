import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo, updateTodo } from "../features/todo/todoSlice";

export default function Todos() {
  const todos = useSelector((state) => state.todos);

  const dispatch = useDispatch();
  return (
    <div>
      <div>Todos</div>
      <ul className="w-[350px] flex flex-col   text-white px-3 py-3">
        {todos.map((todo) => (
          <li
            className="w-[100%] flex flex-row flex-wrap justify-between"
            key={todo.id}
          >
            {todo.text}{" "}
            <div>
              <button
                className="border px-2"
                onClick={() => dispatch(removeTodo(todo.id))}
              >
                X
              </button>{" "}
              <button
                className="border px-2"
                onClick={() => dispatch(updateTodo(todo.id))}
              >
                Update
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
