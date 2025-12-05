import React from 'react'
import SunImage from '../assets/KTU.jpg'
import '../styles/Welcome.css'
const Welcome = () => {
  return (
    <div class="welcome">
      <h1>Welcome</h1>
      <img src={SunImage} alt="IMAGES" /> 
      <img src={SunImage} alt="img" />
    </div>
  )
}

export default Welcome
