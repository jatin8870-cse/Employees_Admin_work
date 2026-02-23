import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()
const AuthProvider = ({children}) => {

  const [userData, setuserData] = useState(null)
   
  useEffect(() => {
     setLocalStorage()
    const{employeesData} = getLocalStorage()
    setuserData(employeesData)
   }, [])
  
  return (
    <div>
      <AuthContext.Provider value={[userData,setuserData]}>
      {children}
      </AuthContext.Provider>  
    </div>
  )
}

export default AuthProvider

