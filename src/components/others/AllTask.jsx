import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
  const [UserData,setUser] = useContext(AuthContext)
  return (
    <>
    <div id='alltask' className='bg=[1c1c1c] mt-5  h-48 md:overflow-auto rounded md:p-5'>
      <div className="bg-red-400  mb-2 py-4 flex rounded justify-between px-4 ">
        <h3 className='md:w-1/5 mx-1 text-white'>employee Name</h3>
        <h4 className='md:w-1/5 mx-1 text-white'>New Tasks</h4>
        <h5 className='md:w-1/5 mx-1 text-white'>Completed</h5>
        <h5 className='md:w-1/5 mx-1 text-white'>Failed</h5>
      </div>

      {UserData?.map((elem, idx) => {
        return (  <div key={idx} className="bg-emerald-500 mb-2 flex rounded justify-between py-4 px-4">
          <h3 className='md:w-1/5 text-blue-600'>{elem.firstName}</h3>
          <h4 className='md:w-1/5 text-blue-600'>{elem.newTaskCount}</h4>
          <h5 className='md:w-1/5 text-blue-600'>{elem.completedCount}</h5>
          <h5 className='md:w-1/5 text-blue-600'>{elem.failedCount}</h5>
        </div>
      )})}
    </div>



    </>
  )
}

export default AllTask
