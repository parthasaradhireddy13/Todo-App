import "./TodoItem";
import TodoItem from "./TodoItem";

export default function TodoList({tasks,setTasks,setTask,setEditId,editId}) {
  return (
    <div>
      {tasks.map((task)=>(
        <TodoItem
        key={task.id}
        task={task}
        setTasks={setTasks}
        setTask={setTask}
        setEditId={setEditId}
        editId={editId}
      />
      ))}
    </div>
  )
}
