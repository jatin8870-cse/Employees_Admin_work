import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

const AdminDashboard = (props) => {
  // console.log(props)
  return (
 <div className="relative h-screen w-full overflow-hidden bg-black p-10">
  
  {/* Top 3D Glow Layer */}
  <div className="absolute -top-40 left-1/2 -translate-x-1/2 
                  w-[800px] h-[500px] 
                  bg-gradient-to-b from-white/10 via-purple-500/20 to-transparent 
                  blur-[120px] rounded-full 
                  animate-topGlow">
  </div>

  {/* Moving 3D Orb */}
  <div className="absolute -top-20 right-20 
                  w-72 h-72 
                  bg-purple-600/30 
                  rounded-full 
                  blur-[100px] 
                  animate-floatBlack">
  </div>
  <div className="relative z-10 text-white">
    < Header changeUser={props.changeUser} />
     <CreateTask />
      <AllTask />
  </div>
     
    </div>
  )
}

export default AdminDashboard
