import React from 'react'

const completeTask = ({data}) => {

  return (
    <div>
       <div className=' flex-shrink-0 h-full w-[300px] min-h-[35vh] bg-green-400 rounded-xl p-5'>
          <div className='flex    items-center justify-between'>
            <h3 className='bg-red-600 px-3 py-1 text-sm'>high</h3>
            <h4 className='text-sm'>{data.date}</h4>
          </div>
          <h2 className='mt-5 text-2xl font-semibold '>{data.title} </h2>

          <h4 className='mt-5 text-2xl font-semibold '>{data.category} </h4>
          <p className='text-sm mt-2'>{data.description}</p>
          <div className="mt-2">
            <button className='w-full'>complete</button>
          </div>
      </div>
    </div>
  )
}

export default completeTask
