import React, { useEffect, useState } from 'react'
/*
 useEffect is used to handle side effects such as API calls,
 timers,events listeners and subscriptions.
*/

const Useefct = () => {
    const [user, setUser] =useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>setUser(data))
    },[]);
    
  return (
    <div>
        <h2>User List</h2>
        {user.map((users)=>(<p key={users.id}>{users.name}</p>))}

    </div>
  )
}

export default Useefct