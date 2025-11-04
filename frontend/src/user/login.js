import React from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { userLogin } from '../slice/userSlice'

function login() {
    const {user}=useSelector(state=>state.user)
     const dispatch=useDispatch()
    console.log(user)
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [users,setUsers]=useState([])

    const handleSubmit=(e)=>{
     e.preventDefault()
     setUsers([...users,{email,password}])
     dispatch(userLogin(users))
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
        type='email'
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />
        <input
         type='password'
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />
        <button type='submit'>Login</button>
      </form>
    </div>
  )
}

export default login
