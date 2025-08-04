import React from 'react'
import { useState } from 'react'

const AcceptTask = ({data}) => {
    
    const [completed, setCompleted] = useState(false);
     const handleComplete = () => {
   setCompleted(prev => !prev);
  
    console.log("click");
    
  };
    
    
  return (
    <div>
       <div className=' flex-shrink-0 h-full w-[300px] bg-violet-500 min-h-[35vh] rounded-xl p-5'>
          <div className='flex    items-center justify-between'>
            <h3 className='bg-red-600 px-3 py-1 text-sm'></h3>
            <h4 className='text-sm'>{data.date}</h4>
          </div>
          <h2 className={`  mt-2 px-4 py-1 rounded-lg text-white
          ${completed ? " line-through hover:bg-yellow-600" : " hover:bg-green-600"}`}> {data.title} </h2>
          <p className='text-sm mt-2'>{data.description}</p>
      <div className="flex justify-between ">
        <button onClick={handleComplete}  className='bg-green-500 py-1 px-2 text-sm'>  {completed ? "Mark as Incomplete" : "Mark as Complete"}</button>
        <button   className='bg-red-500 py-1 px-2 text-sm'>mark as failed</button>
      </div>
      </div>
    </div>
  )
}

export default AcceptTask
