import { createContext, useState } from 'react'
import { jwtDecode } from 'jwt-decode'

const AuthContext = createContext()

const getUserFromToken = (token) => {
    try {
        const decoded = jwtDecode(token)
        if (decoded.exp * 1000 < Date.now()) return null
        return decoded
    } catch {
        return null
    }
}

const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token') || '')
    const user = getUserFromToken(token)

    const login = (newToken) => {
        localStorage.setItem('token', newToken)
        setToken(newToken)
    }

    const logout = () => {
        localStorage.removeItem('token')
        setToken('')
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