import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'


const AllTask = () => {
  
  const [userData, setUserData] = useContext(AuthContext)
  return (
    <div className='bg-[#1c1c1c] mt-5  h-48 rounded   p-5'>
      <div className='bg-red-400 gap-1 font-bold text-lg mb-1 px-4 py-2 flex justify-between  rounded'>
        <h2 className=' w-1/5 px-6 '>Employee Name</h2>
        <h3 className= ' w-1/5 px-6 '>NewTask</h3>
        <h5  className=' w-1/5 px-6 '>Active Task</h5>
          <h5  className=' w-1/5 px-6'>Completed Task</h5>
            <h5  className=' w-1/5 px-6'> Failed Task</h5>
      </div>
      <div className='h-[80%] overflow-y-auto '>
        {userData?.map(function(elem ,key){
    return   <div key={key} className='border-2 border-emerald-400 font-bold text-lg  gap-2 mb-1 px-4 py-2 flex justify-between  rounded'>
        <h2 className=' px-6 w-1/5 text-blue-500'> {elem.firstName}</h2>
        <h3 className= ' w-1/5 px-6 text-yellow-400'>{elem.taskCount.newTask}</h3>
        <h5  className=' w-1/5 px-6 text-green-500'>{elem.taskCount.active}</h5>
           <h5  className=' w-1/5 px-6 text-white-500'>{elem.taskCount.completed}</h5>
              <h5  className=' w-1/5 px-6 text-red-500'>{elem.taskCount.failed}</h5>
      </div>
      })}
      </div>
    </div> 
  )
}

export default AllTask
