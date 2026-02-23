import React from 'react'

 export const CompleteTask = ({data}) => {
  // console.log(data);
  return (
    <div className=' flex-shrink-0  h-full p-5 w-[300px] bg-blue-400 rounded-xl'>
               <div className='flex justify-between  item-center '>
                 <h3 className='bg-red-600  text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='font-sm'>{data.date}</h4>
               </div>
               <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
               <p className='text-sm mt-5'>{data.description}</p>
              
              <div className='mt-2'>
               <button className='w-full px-3 py-1 bg-white text-black rounded'>Completed</button>
              </div>
              </div>
  )
}

export default CompleteTask
