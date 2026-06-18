import "./TodoItem.css";
export default function TodoItem({task,tasks,setTasks,setTask,setEditId,editId}) {

    function toggleComplete() {
        setTasks(prev =>
        prev.map(t =>
        t.id === task.id ? { ...t, completed: !t.completed } : t
            )
        );
    }

    function deleteTask() {
         setTasks(prev => prev.filter(t => t.id !== task.id));

        if (editId === task.id) {
             setTask("");
            setEditId(null);
         }
    }

    function startEdit(){
        setTask(task.text);
        setEditId(task.id);
    }


  return (
    <div className="todo-item">
        <div className="left">
            <div className={`circle ${task.completed?"done":""}`}
            onClick={toggleComplete}
            >
                {task.completed?"✓":""}
            </div>
            <span className={task.completed?"strike":""}>{task.text}

            </span>
        </div>
        <div className="actions">
            <button onClick={startEdit}>✏️</button>
            <button onClick={deleteTask}>🗑️</button>
        </div>
    </div>
  );
}
