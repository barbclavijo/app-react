
import { createContext, useState } from 'react'

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    const tokenStorage = localStorage.getItem('token')

   
    const [token, setToken] = useState(tokenStorage || '')
    const [user, setUser] = useState(() => {
        try {
            return tokenStorage ? JSON.parse(atob(tokenStorage)) : null
        } catch (e) {
            return null
        }
    })

    const login = (userObj) => {
        const tokenValue = btoa(JSON.stringify(userObj))
        setToken(tokenValue)
        localStorage.setItem('token', tokenValue)
        setUser(userObj)
    }

    const logout = () => {
        setToken('')
        localStorage.removeItem('token')
        setUser(null)
    }

    const isAuthenticated = !!user
    const isAdmin = user?.role === 'admin'

    return (
        <AuthContext.Provider value={{ token, user, login, logout, isAuthenticated, isAdmin }}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext, AuthProvider }