import React from 'react'
import Header from '../others/Header'
import TaskListNumber from '../others/taskListNumber'
import TaskList from '../taskList/TaskList'

const EmployeeDashboard = (props) => {
  
  
  return (        
    <>
      <div className='text-white h-full md:h-screen  bg-yellow-200 container mx-auto px-5 md:px-10'>
        {/* dashboard */}
      
        {/* <h3 className='text-xl text-center font-bold'>You have {data ? data.tasks.length : 0} tasks assigned</h3> */}
        <Header changeUser={props.changeUser} data={props.data}/>
        <TaskListNumber data={props.data}/>
        <TaskList data={props.data}/>
      </div>
    </>
  )
}

export default EmployeeDashboard
