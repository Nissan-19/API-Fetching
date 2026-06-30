import React, { useEffect, useState } from 'react'

const App = () => {

  const [users, setUsers] = useState([])

  useEffect(()=>{
    const fetchUsers = async()=>{
      const response = await fetch("https://jsonplaceholder.typicode.com/users")
      const data = await response.json()

      setUsers(data)
    }

    fetchUsers()
  }, [])

  return (
    <div>
      <h1>Basic API calling</h1>
      <h2>Users Data</h2>
        <ul>{users.map((user)=>(
          <li key={user.id}>
            <h3>{user.name}</h3>
            <p> Email: {user.email}</p>
            <p> City: {user.address.city}</p>
          </li>
        ))}</ul>
    </div>
  )
}

export default App
