import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { useState } from 'react';
import newTask from '../taskList/newTask';

const CreateTask = () => {
      const [UserData, setUserData] = useContext(AuthContext)
  

  const [title, setTitle] = useState("");
  const [taskDescription, settaskDescription] = useState("");
  const [taskDate, settaskDate] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [category, setCategory] = useState("");

  const [newTask, setNewTask] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault();

    setNewTask({ title, taskDescription, taskDate, assignedTo, category, active: false, newTask: true, failed: true, completed: false });

    const data = UserData;
    


    // console.log("this is employees",data);
    data.forEach(function (elem) {
      if (elem.firstName == assignedTo) {
        elem.tasks.push(newTask);
        elem.newTaskCount += 1;
      }

    })
    setUserData(data)
    console.log(data);
    
  

    setTitle("");
    settaskDescription("");
    settaskDate("");
    setAssignedTo("");
    setCategory("");


  };
  return (
    <div>
      <div className="">
        <form onSubmit={handleSubmit}>
          <div className="md:flex  justify-around overflow-x-hidden text-black border rounded-md mt-5 p-5">
            <div className="mt-5 text-white">
              <h3>task title</h3>
              <input type="text " className='  rounded p-1 text-black' placeholder='add title' value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <h3>Date</h3>
              <input type="date" className='rounded p-1 text-black' value={taskDate} onChange={(e) => settaskDate(e.target.value)} />
              <h3>asign to</h3>
              <input type="text" className='rounded p-1 text-black' placeholder='employee name' value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} />
              <h3>category</h3>
              <input type="text" className='rounded p-1 text-black'  placeholder='design' value={category} onChange={(e) => setCategory(e.target.value)} />
            </div>


            <div className=" flex flex-col">
              <h3>descriptions</h3>
              <textarea name="" id="" cols='30' rows='10' value={taskDescription} onChange={(e) => settaskDescription(e.target.value)}></textarea>
              <button className='bg-green-400 rounded-lg mt-2'>create task</button>
            </div>


          </div>

        </form>
      </div>
    </div>
  )
}

export default CreateTask
