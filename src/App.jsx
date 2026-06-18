import "./App.css";
import { useState ,useEffect} from "react";
import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import FilterButtons from "./components/FilterButtons";
import TodoList from "./components/TodoList";
export default function App() {

    const [task,setTask]=useState("");


    const [tasks, setTasks] = useState(() => {
  try {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [e];
  }
});

    useEffect(() => {
      try {
        localStorage.setItem("tasks", JSON.stringify(tasks));
      } catch (e) {
      console.error("localStorage error", e);
    }
}, [tasks]);


    const [editId,setEditId]=useState(null);
    const [filter,setFilter]=useState("all");

  const filteredTasks = tasks.filter((t) => {

  if (filter === "completed") {
    return t.completed;
  }

  if (filter === "pending") {
    return !t.completed;
  }

  return true;
});

  return (
    <div className="app">

        <Header/>

        <TodoInput
        task={task}
        setTask={setTask}
        tasks={tasks}
        setTasks={setTasks}
        editId={editId}
        setEditId={setEditId}
        />


        <FilterButtons
          filter={filter}
          setFilter={setFilter}

        />


        <TodoList
        tasks={filteredTasks}
        setTasks={setTasks}
        setTask={setTask}
        setEditId={setEditId}
        editId={editId}
        />
    </div>
  )
}
