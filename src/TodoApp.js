import React, { useState } from "react"

function TodoApp() {
  const [task, setTask] = useState("")
  const [todos, setTodos] = useState([])

  const addTodo = () => {
    if (task.trim()) {
      setTodos([...todos, task])
      setTask("")
    }
  }

  const deleteTodo = (i) => {
    setTodos(todos.filter((_, idx) => idx !== i))
  }

  return (
    <div>
      <input
        placeholder="Enter todo"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((t, i) => (
          <li key={i}>
            {t}
            <button onClick={() => deleteTodo(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoApp
