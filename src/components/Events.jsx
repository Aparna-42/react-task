import React from 'react'

const Events = () => {
    const handleClick=()=>{
        console.log("you clicked me");
    }
    const mouseEnter=()=>{
        console.log("mouse entered");
    }
    const mouseLeave=()=>{
        console.log("mouse left");
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        alert("form submitted");
    }
  return (
    <div>
      <button onClick={handleClick} onMouseEnter={mouseEnter} onMouseLeave={mouseLeave}>click me</button>
      {/* <button onClick={alert('hiii')}>alert me</button> */}
      <button onClick={()=> alert('hii')}>alert me</button>

        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='enter your name' onChange={(e)=>{
                console.log(e.target.value)
            }
            }/>
            <button type="submit">button</button>
        </form>

    </div>
  )
}

export default Events
