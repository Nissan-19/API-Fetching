import React, { useEffect, useState } from 'react'

const App = () => {

  const [users, setUsers] =  useState([])
  const [loading, setLoading]= useState(true)

  useEffect (()=>{

    const fetchUsers = async ()=>{
    const response = await fetch ("https://jsonplaceholder.typicode.com/users")
    const data = await response.json()

    setUsers(data)
    setLoading(false)
    }
    fetchUsers()

  },[])

  if(loading){
    return <h2>Loading Users...</h2>
  }

  return (
    <div>
      <h1>Exercise 2. API fetching with loading</h1>
      <h2>Users Data</h2>

      <ul>{users.map((user)=>(
        <li key={user.id}>
          <h3>{user.name}</h3>
          <p>Email : {user.email}</p>
        </li>
      ))}</ul>
    </div>
  )
}

export default App
