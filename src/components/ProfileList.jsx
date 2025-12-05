import React from 'react'
import Profile from './Profile'
import contacts from '../data/contacts'

const ProfileList = () => {
console.log(contacts)
  return (
    <div>
      <h1>ProfileList</h1>
      {
        contacts.map((item)=>(
            <Profile key={item.id} person={item} />
        ))
      }
    </div>
  )
}

export default ProfileList
