import React from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
const CreateTask = () => {

    const [userData,setUserData] = useContext(AuthContext)
//  console.log(userData)

    const [taskTitle, settaskTitle] = useState('')
    const [taskDiscription, settaskDiscription] = useState('')
    const [taskDate, settaskDate] = useState('')
    const [AsignTo, setAsignTo] = useState('')
    const [taskCategory, settaskCategory] = useState('')

    const [newTask, setNewTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()

     const  taskobj= {
      title: taskTitle,
      description: taskDiscription,
      date: taskDate,
      AsignTo,
      category: taskCategory,
      active: false,
      newTask: true,
      failed: false,
      completed: false
       }        //that are way to take the dat from local storage
      //  const data = JSON.parse(localStorage.getItem('employees')) || []
      // const data= userData
    
      const updatedUsers = userData.map((emp) => {
      if(emp.firstName === AsignTo) {
         emp.tasks = emp.tasks || []
         emp.tasks.push(taskobj)

         // update count
         emp.taskCount = emp.taskCount || {}
         emp.taskCount.newTask = (emp.taskCount.newTask || 0) + 1
      }
      return emp
    })

  //     data.forEach(function(elem){
  //       if(AsignTo == elem.firstName ) {
  //         emp.tasks = emp.tasks || []
  //       elem.setNewtasks.push(taskobj)
  //        elem.taskCount.newTask = (elem.taskCount.newTask || 0) + 1
  //     }
  //   })
  //   setUserData(data)                                                                                
  //  console.log(userData)
      
    settaskTitle('')
    settaskDiscription('')
    settaskDate('')
    setAsignTo('')
    settaskCategory('')                                             
    }
  return (
    <div className=' mt-10'>
        <form onSubmit ={(e)=>submitHandler(e)
        }
        className='bg-[#1c1c1c] rounded flex flex-wrap w-full item-start justify-between '>

       <div className='w-1/2'>

        <div>
            <h3 className='text-sm text-gray-300 mb-2'>Task Title</h3>
            <input 
             value={taskTitle}
            onChange={(e) => settaskTitle(e.target.value)}
            className='text-sm py-3 px-2 mb-2 w-4/5 rounded outline-none bg-transparent border-gray-200 border' type="text" placeholder='Make desine' />
         </div>

        <div>
            <h3 className='text-sm text-gray-300 mb-2'>Date</h3>
            <input 
            value={taskDate}
            onChange={(e) => settaskDate(e.target.value)}
            className='text-sm mb-2 py-3 px-2 w-4/5 rounded outline-none bg-transparent border-gray-200 border' type="date" />
         </div>  

        <div>
            <h3 className='text-sm text-gray-300 mb-2'>Assign to</h3>
            <input 
             value={AsignTo}
            onChange={(e) => setAsignTo(e.target.value)}
            className='text-sm mb-2 py-3 px-2 w-4/5 rounded outline-none bg-transparent border-gray-200 border' type='text' placeholder='Employee Name' />
        </div>

        <div>
            <h3 className='text-sm text-gray-300 mb-2'>Category</h3>
            <input 
            value={taskCategory}
            onChange={(e) => settaskCategory(e.target.value)}
            className='text-sm mb-2 py-3 px-2 w-4/5 rounded outline-none bg-transparent border-gray-200 border' type='text' placeholder='design,dev,etc' />
        </div> 

        
       </div>

       <div className='w-2/5 flex flex-col items-start'>
            <h3 className='text-sm text-gray-300 mb-4'>Description</h3>
            <textarea 
            value={taskDiscription}
            onChange={(e) => settaskDiscription(e.target.value)}
             className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-gray-200 border' name="" id="" cols="30" rows="10" ></textarea>
            <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create task</button>
           </div>
        </form>
     </div>
  )
}

export default CreateTask
