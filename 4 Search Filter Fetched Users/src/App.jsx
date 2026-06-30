import React, { useEffect, useState } from 'react'

const App = () => {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchText, setSearchText] = useState("")

  useEffect (()=>{

    const fetchUsers = async () =>{

      try {
        const response = await fetch ("https://jsonplaceholder.typicode.com/users")
        const data = await response.json()

        setUsers(data)
      } catch (error) {
        setError("Something went wrong while fetching users")
      } finally{
        setLoading(false)
      }
    }

    fetchUsers()

  },[])

  if (error){
    return <h2>{error}</h2>
  }

  if(loading){
    return <h2>Loading ...</h2>
  }

  const filteredUsers = users.filter((user)=>
    user.name.toLowerCase().includes(searchText.toLowerCase())
  )


  return (
    <div>
      <h1>Search Fetched Users</h1>
      <h2>User Data</h2>

      <input 
        type="text" 
        placeholder='Search Users...'
        value={searchText}
        onChange={(e)=>setSearchText(e.target.value)}
        />

      <ul>
        {filteredUsers.map((user)=>(
          <li key={user.id}>
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>City : {user.address.city}</p>
          </li>
        ))}
      </ul>

    </div>
  )
}

export default App
