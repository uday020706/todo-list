import { useState } from 'react'
import { useEffect } from "react";
import Navbar from './components/Navbar';
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { ImCheckboxUnchecked } from "react-icons/im";
import { ImCheckboxChecked } from "react-icons/im";

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(false)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])

  const saveToLs = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLs()
  }

  const handleChange = ((e) => {
    setTodo(e.target.value)
  })

  const handleEdit = (e, id) => {
    let t = todos.filter(item => item.id === id)
    if (t.length > 0) {
      setTodo(t[0].todo)
    }

    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
    saveToLs(newTodos)
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
    saveToLs()
  }

  const handleCheckbox = (e) => {
    let id = e.target.name
    console.log(id)
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    saveToLs()
  }

  const toggleFinished= (e) => {
    setshowFinished(!showFinished)
  }
  

  return (
    <>
      <Navbar />
      <div className="container my-3 mx-auto py-5 bg-violet-100 rounded-xl min-h-[90vh] w-[90vw]">
        <div className="todo mx-5">
          <h1 className='text-center font-bold text-2xl '>iTask - Manage your todos at one place!</h1>
          <h2 className='text-lg font-bold my-2'>Add a Todo</h2>
          <div className='flex justify-center gap-2'>
          <input value={todo} onKeyDown={(e) => { if (e.key === "Enter" && todo.length>3) { handleAdd() } }} onChange={handleChange} type="text" placeholder='Enter your task' className='w-full border-2 rounded-xl py-1 px-5' />
          <button onClick={handleAdd} disabled={todo.length<=3} className='disabled:bg-violet-600 disabled:cursor-default bg-violet-900 text-white hover:bg-violet-950 px-2 py-1 rounded-2xl cursor-pointer transition-all font-medium w-25'>Add</button>
          </div>
        </div>
        <div className="todos m-5">

          {/* <div className='flex gap-2 justify-end '><input onChange={toggleFinished} type="checkbox" checked={showFinished} />Show Finished</div> */}

          <div className='flex gap-2 justify-end items-center transition-all duration-75 cursor-pointer ' onClick={toggleFinished}>{showFinished?(<ImCheckboxChecked />):(<ImCheckboxUnchecked />)}Show All Todos</div>

          <div className='flex justify-center'>
          <div className="seprator h-1 bg-black w-[90%] opacity-10 my-2"></div>
          </div>
          <h2 className='text-lg font-medium'>Your Todos</h2>
          
          {todos.length === 0 && <div className='mx-3 my-1'>No Todos to display!</div>}
          <div className="text  ">
            {todos.map(item => {
              return (showFinished || !item.isCompleted) && <div key={item.id} className=' text-lg flex justify-between w-full mb-3'>
                <div className="checkbox flex items-center gap-2">
                  <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
                  <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
                </div>
                <div className="buttons flex flex-row justify-end my-1 h-full">
                  <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-violet-900 text-white hover:bg-violet-950 mx-2 py-1 px-2 justify-center rounded-lg cursor-pointer transition-all font-medium'><FaEdit /></button>
                  <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-900 text-white hover:bg-violet-950 mx-2 py-1 px-2 justify-center rounded-lg cursor-pointer transition-all font-medium'><MdDelete /></button>
                </div>
              </div>
            })}
          </div>
        </div>

      </div>
      
    </>
  )
}

export default App
