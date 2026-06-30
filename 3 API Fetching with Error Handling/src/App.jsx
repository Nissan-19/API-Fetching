import React, { useEffect, useState } from 'react'

const App = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading]= useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    const fetchUsers = async()=>{
      try {
          const response = await fetch ("https://jsonplaceholder.typicode.com/users")
          const data = await response.json()

          setUsers(data)
      } catch(error){
        setError("Something went wrong while fetching users")
      } finally {
        setLoading(false)
      }

    }

    fetchUsers()
  },[])

  if(loading){
    return <h2>Loading...</h2>
  }

  if(error){
    return <h2>{error}</h2>
  }

  return (
    <div>
      <h1>Exercise 3: API Fetching with Error Handling</h1>
      <h2>Users Data</h2>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>City: {user.address.city}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
