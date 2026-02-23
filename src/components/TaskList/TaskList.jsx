import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTaks from './CompleteTask'
import FailedTask from './FailedTask'
import { useState } from 'react'


const TaskList = ({ data }) => {


  return (
    <div id='tasklist' className='h-70 overflow-x-auto  flex item-center justify-start gap-5  flex-nowrap w-full px-20  py-6  mt-10 rounded-2xl'>
      {data?.tasks?.map((elm, idx) => {

        if (elm.newTask) {
          return <NewTask key={idx} data={elm}/>
        }
        
        if (elm.active) {
       return<AcceptTask key={idx} data={elm} />
        }
        
        if (elm.failed) {
          return <FailedTask key={idx} data={elm}/>
        }
        
        if (elm.completed) {
          return <CompleteTaks key={idx} data={elm}/>
        }

        return null
      })}
    </div>
  )
}



export default TaskList
