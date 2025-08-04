import React, { createContext, useState, useEffect, use } from 'react'
import { getLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    // localStorage.clear()
    

    const [UserData, setUserData] = useState(null)

    useEffect(() => {
        const { employees } = getLocalStorage()
        if (!employees || employees.length === 0) {
            setUserData([]);
            return;
            
        }
        setUserData(employees )
    
    }, [])


    return (
        <div>
            <AuthContext.Provider value={[UserData, setUserData]}>

                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider
