import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const Todo = () => {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()

        await axios.post("http://localhost:8000/add", {
            title,
            description
        })
        alert("Task added sucessfully")
        setTitle("")
        setDescription("")

    }
    
    return (
        <div className='container1'>
            <div>
            <h2>ToDo-List</h2>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Add title' required className='inp'/>{"         "}
            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder='Add description' className='inp' /> <br />
            <button onClick={handleSubmit} className='addbtn'>Add List</button>
</div>
        </div>
    )
}

export default Todo
