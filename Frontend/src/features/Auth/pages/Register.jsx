import React, { useState } from 'react'
import FormGroup from '../components/FormGroup'
import "../styles/register.scss"
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Register = () => {

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate();

  const {loading, handleRegister} = useAuth()

  async function handleSubmit(e){
    e.preventDefault()
    await handleRegister({username, email, password})
    navigate("/")
  }

  return (
    <div className="register-page">
        <div className="form-container">
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
                <FormGroup
                  value={username}
                  onChange={(e)=>setUsername(e.target.value)}
                  label="Name" placeholder="Enter your Name" />
                <FormGroup 
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  label="Email" placeholder="Enter your email" />
                <FormGroup 
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  label="Password" placeholder="Enter your password" />
                <button type="submit">Register</button>
            </form>
            <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    </div>
  )
}

export default Register