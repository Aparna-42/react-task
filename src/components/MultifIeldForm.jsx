import React from 'react'
import {useState} from 'react'

const MultifIeldForm = () => {
    const[FormData,setFormData]=useState({
        name:"",
        email:"",
        age:"",
        city:""
    })

    const handleChange=(e)=>{
        const {name,value}=e.target
        setFormData((prevData)=>({
            ...prevData,
            [name]:value,
        }))
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(FormData)
        alert(JSON.stringify(FormData,null,2))
        setFormData({
            name:"",
            email:"",
            age:"",
            city:""
        })
    }
    


  return (
    <div>
      <div>MultifIeldForm</div>
        <form>
            <div>
                <label htmlFor=''>Name:</label>
                <input name="name" type="text" value={FormData.name} onChange={handleChange}/>
            </div>
            <div>
                <label htmlFor=''>Email:</label>
                <input name="email" type="email" value={FormData.email} onChange={handleChange}/>
            </div>
            <div>
                <label htmlFor=''>Age:</label>
                <input name="age" type="number" value={FormData.age} onChange={handleChange}/>
            </div>
            <div>
                <label htmlFor=''>City:</label>
                <input name="city"type="text" value={FormData.city} onChange={handleChange}/>
            </div>
            <button type='submit' className="border-2 border-amber-900" onClick={handleSubmit}>Submit</button>
        </form>
    </div>
  )
}

export default MultifIeldForm
