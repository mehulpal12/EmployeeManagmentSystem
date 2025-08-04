import React from 'react'

const newTask = ({data}) => {
   
    
  return (
    <div>
      <div className=' flex-shrink-0 h-full w-[300px] min-h-[35vh] bg-blue-400 rounded-xl p-5'>
          <div className='flex    items-center justify-between'>
            {/* <h3 className='bg-red-600 px-3 py-1 text-sm'>{data.title}</h3> */}
            <h4 className='text-sm'>26 june 2025</h4>
          </div>
          <h3 className='text-2xl font-semibold mt-2'>{data.title}</h3>
          <h4 className='mt-5 text-2xl font-semibold '>{data.category} </h4>
          <p className='text-sm mt-2'>{data.description}</p>
           <div className="flex justify-between ">
        <button className='bg-green-500 py-1 px-2 text-sm'>accept the task</button>
       
      </div>
      </div>
    </div>
  )
}

export default newTask
