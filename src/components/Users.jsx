import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'

const Users = () => {
    const [users,setUsers] = useState([])
    const [error,setError] = useState(null)
    useEffect(()=>{
        const fetchData = async()=>{
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users')
                console.log(response.data)
                if(response.status!=200){
                    throw new Error("Users retrievel failed")
                }
                setUsers(response.data)
            } catch (error) {
                console.log(error)
                setError(error.message)
                
            }
        }
    fetchData()

    },[])

    if(error) return (<p>Error: {error}</p>)
  return (
    <div>
      <ul>
        {users.map((user)=>(
            <li class="text-3xl font-bold underline text-amber-800 hover:bg-amber-300 text-amber-50 bg-amber-200" key={user.id}>{user.name}</li>
        ))
    }
      </ul>
    </div>
  )
}

export default Users