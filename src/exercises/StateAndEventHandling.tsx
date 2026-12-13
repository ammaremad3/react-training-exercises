// Exercise 6 - Counter
/*
import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  function increment() {
    setCount((currentCount) => currentCount + 1)
  }

  function decrement() {
    setCount((currentCount) => Math.max(0, currentCount - 1))
  }

  function reset() {
    setCount(0)
  }

  return (
    <div>
      <p>Count: {count}</p>
      <div className="actions">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement} disabled={count === 0}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  )
}
*/

// Exercise 7 - Task List
import { useState } from 'react'
import type { FormEvent } from 'react'

type Task = {
  id: number
  text: string
  completed: boolean
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [taskText, setTaskText] = useState('')
  const [nextId, setNextId] = useState(1)

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = taskText.trim()
    if (!text) return

    const task = { id: nextId, text, completed: false }
    setTasks((currentTasks) => [...currentTasks, task])
    setNextId(nextId + 1)
    setTaskText('')
  }

  function toggleTask(id: number) {
    setTasks((currentTasks) => currentTasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    ))
  }

  function deleteTask(id: number) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  return (
    <div>
      <form onSubmit={addTask}>
        <label htmlFor="task">New task</label>
        <div className="actions">
          <input id="task" value={taskText} onChange={(event) => setTaskText(event.target.value)} />
          <button type="submit" disabled={!taskText.trim()}>Add task</button>
        </div>
      </form>
      {tasks.length === 0 && <p>No tasks yet.</p>}
      <ul className="item-list">
        {tasks.map((task) => (
          <li key={task.id}>
            <label className={task.completed ? 'completed' : undefined}>
              <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
              {task.text}
            </label>
            <button onClick={() => deleteTask(task.id)} aria-label={'Delete ' + task.text}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
