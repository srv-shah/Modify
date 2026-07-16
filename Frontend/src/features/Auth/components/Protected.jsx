import React from 'react'
import { useAuth } from '../hooks/useAuth'
import { Navigate, useNavigate } from 'react-router'

const Protected = ({children}) => {

    const {user, loading} = useAuth()
    const navigte = useNavigate()

    if(loading){
        return <h1>Loading...</h1>
    }
    if(!loading && !user){
        return <Navigate to="/login"/>
    }
  return children
}

export default Protected