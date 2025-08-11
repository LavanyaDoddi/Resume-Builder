import React, { createContext, useEffect, useState } from 'react'
import { API_PATHS } from '../utils/apiPath'
import axiosInstance from '../utils/axiosInstance'


export const UserContext = createContext()

const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoding] = useState(true)

    useEffect(() => {
        if (user) return


        const accessToken = localStorage.getItem('token')
        if (!accessToken) {
            setLoding(false)
            return
        }

        const fetchUser = async () => {
            try {

                const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE)
                setUser(response.data)

            } catch (error) {
                console.error("User not authenticated", error)
                clearUser()
            }
            finally {
                setLoding(false)
            }
        }
        fetchUser()
    }, [])

    //Update use

    const updateUser = (userData) => {
        setUser(userData)
        localStorage.setItem('token', userData.token)
        setLoding(false)
    }

    const clearUser = () => {
        setUser(null)
        localStorage.removeItem('token')
    }

    return (<UserContext.Provider value={{ user, loading, updateUser, clearUser }}>
        {children}
    </UserContext.Provider>)

}


export default UserProvider