import { useState } from "react";
import Todos from "./components/Todos";

import "./App.css";
import AddTodo from "./components/AddTodo";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="w-[100%] h-[100vh] flex flex-col justify-center items-center bg-gray-500">
      <div className="w-auto h-auto bg-gray-700 px-4 py-5 rounded-lg shadow-2xl outline-none border-none">
        <h1>Learn about redux toolkit: Todo</h1>
        <AddTodo />
        <Todos />
      </div>
    </div>
  );
}

export default App;
