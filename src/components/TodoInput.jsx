import "./TodoInput.css"

export default function TodoInput({task,setTask,tasks,setTasks,editId,setEditId}) {

    function addTask(){
        if(task.trim()==="") return;
        const newTask={
            id:Date.now(),
            text:task,
            completed:false,
        };
        setTasks([...tasks,newTask]);
        setTask("");
    }

    function editTask(){
        if(task.trim()==="") return;
        const updatedTasks=tasks.map((t)=>(
            t.id===editId?{...t,text:task}:t
        ));
        setTasks(updatedTasks);
        setTask("");
        setEditId(null);
    }

  return (
    <div className="input">
        <input value={task} className="input-box" onChange={(e)=>setTask(e.target.value)} type="text" placeholder="What needs to be done?" />
        <button className="add" onClick={editId!==null?editTask:addTask}>
            {editId!==null?"Edit Task":"Add Task"}
        </button>
    </div>
  )
}
