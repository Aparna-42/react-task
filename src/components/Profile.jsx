//type rafc - to get below format

import React from 'react'

const Profile = (props) => {
    console.log(props)
    const {name,img,phone,email}=props.person
  return (
    <div className='main'>
        <h1>My contacts</h1>
        <div>
            <div>
                <h2>{name}</h2>
                <img src={img} alt="Profile Image" />
            </div>
            <div>
                <p>{phone}</p>
                <p>{email}</p>
            </div>

        </div>
    </div>
  )
}

export default Profile
