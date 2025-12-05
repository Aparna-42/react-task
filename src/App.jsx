import Greeting from "./components/Greeting"
import Profile from "./components/Profile"
import Welcome from "./components/Welcome"
import ProfileList from "./components/ProfileList"
import Tasks from "./components/Tasks"
import Events from "./components/Events"
import Counter from "./components/Counter"
import Users from "./components/Users"
import SimpleForm from "./components/SimpleForm"
import MultifIeldForm from "./components/MultifIeldForm"

function App() {
  const person1={
    name:"aparna",
    img:"src/assets/happy.jpg",
    phone:"9876543210",
    email:"aparna@gmail.com"
  }
  const person2={
    name:"rinu",
    img:"src/assets/angry.jpg",
    phone:"6574563425",
    email:"rinu@gmail.com"
  }
  const person3={
    name:"shahma",
    img:"src/assets/calm.jpg",
    phone:"6754321234",
    email:"shahma@gmail.com"
  }
  

  return (
    <>
    {/* <Greeting />
    <Greeting/>
      <h2 style={{color:"yellow",backgroundColor:"black"}}>Welcome to My React App</h2> */}
      {/* <h1>Welcome to My React App</h1> */}
      {/* <Welcome/> */}
      {/* <Profile person={person1}/>
      <Profile person={person2}/>
      <Profile person={person3}/> */}

      {/* <ProfileList/> */}
      {/* <Tasks /> */}
      {/* <Events /> */}
      {/* <Counter size={3}/> */}
      {/* <Users />
      <h1 class="text-3xl font-bold underline">
        Hello world!
      </h1> */}
      {/* <SimpleForm /> */}
      <MultifIeldForm />
    </>
  
  )
}
export default App
