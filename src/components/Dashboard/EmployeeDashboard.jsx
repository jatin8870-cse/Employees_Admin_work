
import Header from '../other/Header'
import TaskListNumber from '../other/TaskListNumber'
import TaskList from '../TaskList/TaskList'


const EmployeeDashboard = ({data, changeUser} ) => {
  //  console.log(props)
  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white">

<div className="absolute -top-40 left-1/2 -translate-x-1/2 
                w-[900px] h-[500px] 
                bg-emerald-500/20 blur-[150px] rounded-full animate-grayGlow"></div>


<div>             
<Header changeUser={changeUser} data={data}/> 
<TaskListNumber data={data} /> 
<TaskList changeUser={changeUser} data={data} />
             </div>
    </div>
  )
}

export default EmployeeDashboard
