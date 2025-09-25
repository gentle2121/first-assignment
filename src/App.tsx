import { useState } from 'react'

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Homepage from './PAGES/Homepage'
import Signup from './PAGES/Signup'
import Login from "./PAGES/Login"
import Alldata from './COMPONENT/Alldata'
import Singledata from './COMPONENT/Singledata'
import Updateprofile from './COMPONENT/Updateprofile'
import ProjectManager from './NEWASSIGNMENT/Project'
import AllProjects from './NEWASSIGNMENT/Allproject'
 

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
<Route path='/' element={<Homepage/>}/>
<Route path='/Signup' element={<Signup/>}/>
<Route path='/Login' element={<Login/>}/>
<Route path='/Alldata' element={<Alldata/>}/>
<Route path="/Singledata/:id" element={<Singledata />} />
     <Route path='/Updateprofile/:id' element={<Updateprofile/>}/>
<Route path='/Project' element={<ProjectManager/>}/>
<Route path='/Allproject' element={<AllProjects/>}/>
     </Routes>   
    </>
  )
}



export default App
