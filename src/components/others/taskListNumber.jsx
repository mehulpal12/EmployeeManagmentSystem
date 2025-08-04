import React from 'react'

const taskListNumber = ({data}) => {
  return (
    <div id='tasklist' className='md:h-[25%] mt-10 md:mt-0
     md:overflow-y-auto flex md:flex-row flex-col items-center justify-start gap-5  w-full'>
        <div className='p-10 py-6 px-9 rounded-xl w-[45%] bg-red-400'>
            <h2 className='text-2xl font-bold'>{data ? data.newTaskCount : 0}</h2>
            <h3 className='text-lg font-semibold'>new task</h3>
        </div>
        <div className='p-10 py-6 px-9 rounded-xl w-[45%] bg-blue-400'>
            <h2 className='text-2xl font-bold'>{data ? data.completedCount : 0}</h2>
            <h3 className='text-lg font-semibold'>completed task</h3>
        </div>
        <div className='p-10 py-6 px-9 rounded-xl w-[45%] bg-green-400'>
            <h2 className='text-2xl font-bold'>{data ? data.failedCount : 0}</h2>
            <h3 className='text-lg font-semibold'>failed task</h3>
        </div>
        {/* <div className='p-10 py-6 px-9 rounded-xl w-[45%] bg-yellow-400'>
            <h2 className='text-2xl font-bold'>{data ? data.newTaskCount : 0}</h2>
            <h3 className='text-lg font-semibold'>new task</h3>
        </div> */}
      
    </div>
    
  )
}

export default taskListNumber
