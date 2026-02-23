import { useContext, useState } from 'react'
import { useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
 import { AuthContext } from './context/AuthProvider'
import { getLocalStorage } from './utils/localStorage'
import { setLocalStorage } from './utils/localStorage'

function App() {
 


  // const [user, setUser] = useState(null)
  //   const [loggedInUserData, setLoggedInUserData] = useState(null)
  //  const authdata  = useContext(AuthContext)
  const [user, setUser] = useState(() => {
  const logged = localStorage.getItem("loggedInUser");
  return logged ? JSON.parse(logged).role : null;
});

const [loggedInUserData, setLoggedInUserData] = useState(() => {
  const logged = localStorage.getItem("loggedInUser");
  return logged ? JSON.parse(logged).data : null;
});
const [userData, setUserData] = useContext(AuthContext)
   
  
   useEffect(() => {
     if(userData) {
       const loggedInUser = localStorage.getItem('loggedInUser')
       if(loggedInUser) {
        const userData = JSON.parse(loggedInUser)
         setUser(userData.role)
         setLoggedInUserData(userData.data)
   }
    }
  },[] )



 

  const handleLogin = (email, password) => {
   if(email === 'admin@me.com' && password == '123') {
    setUser('admin')
     localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin'}))
  }else if([userData]) {
    const employee = userData.find((emp) => emp.email === email && emp.password === password)
    if(employee) {
      setUser('employee')
    setUser('employee')
       setLoggedInUserData(employee)
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
  }
}
  else { 
    alert('Invalid credentials')
  }
}
  

  return (
  <>
  {!user ? <Login handleLogin={handleLogin}   /> : ''}
  {user == 'admin' ? <AdminDashboard  changeUser={setUser} /> : (user== 'employee' ?   loggedInUserData ? <EmployeeDashboard  changeUser={setUser} data={loggedInUserData} /> : null : '')} 
 
  </>
  )
}

export default App
