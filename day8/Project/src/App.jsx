import React from 'react'
import { useState } from 'react'
import Navbar from "./Components/Navbar"
import Login from './Components/Login'
import Body from './Components/Body'
import Top from './Componants/Top'
const App = () => {
 const [state,setState]=useState(false)
  return (
    <div>
      <Login status={state} statusfunction={setState} />
      {(state)?<Body />:<Login  />}

    </div>
  )
}

export default App
  