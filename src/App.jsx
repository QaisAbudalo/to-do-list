import { useEffect, useState } from "react";
import { AiFillDelete } from "react-icons/ai";
import { FaEdit } from "react-icons/fa";

function App() {
  const [item, setItem] = useState('');
  const [todoList, setTodoList] = useState( () => {
    const localValue =localStorage.getItem("ITEMS")
    if (localValue == null){
      return []
    }
    else {
      return JSON.parse(localValue)
    }
  });
  const [editId, setEditId] = useState(null);

  const addItem = () => {
    if (!item.trim()) return;

    if (editId) {
      setTodoList(
        todoList.map(todo =>
          todo.id === editId ? { ...todo, name: item } : todo
        )
      );
      setEditId(null);
    } else {
      setTodoList([
        ...todoList,
        {
          id: crypto.randomUUID(),
          name: item,
          isFinished: false
        }
      ]);
      localStorage.setItem("ITEMS",JSON.stringify(todoList))
    }

    setItem('');
    document.getElementById('i1').focus();
  };

  const toggleTodo = (id) => {
    setTodoList(
      todoList.map(todo =>
        todo.id === id
          ? { ...todo, isFinished: !todo.isFinished }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodoList(todoList.filter(todo => todo.id !== id));
  };

  const StartEdit = (task) => {
    setEditId(task.id);
    setItem(task.name);
    document.getElementById('i1').focus();
  };

  useEffect(() => {
    localStorage.setItem("ITEMS",JSON.stringify(todoList))
  }, [todoList]);

  return (
    <>
      <input
        type="text"
        value={item}
        id="i1"
        onChange={(e) => setItem(e.target.value)}
      />
      <button onClick={addItem}>
        {editId ? "Update Task" : "Add Task"}
      </button>

      <div>
        {todoList.map((task) => (
          <div key={task.id}>
            <input
              type="checkbox"
              checked={task.isFinished}
              onChange={() => toggleTodo(task.id)}
            />
            {task.isFinished ? (
              <span><del>{task.name}</del></span>
            ) : (
              <span>{task.name}</span>
            )}
            <button onClick={() => deleteTodo(task.id)}>
              <AiFillDelete />
            </button>
            <button onClick={() => StartEdit(task)}>
              <FaEdit />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
