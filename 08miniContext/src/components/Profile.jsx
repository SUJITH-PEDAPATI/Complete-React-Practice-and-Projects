import React, {useContext} from 'react'
import userContext from '../Context/UserContext'

function Profile() {
    const {user} = useContext(userContext)
    if(!user) return <h1>Not Logged In</h1>
  return (
    <div>
        <h1>Profile: {user.userName}</h1>
    </div>
  )
}

export default Profile