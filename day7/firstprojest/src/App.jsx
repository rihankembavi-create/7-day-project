import React, { useState } from 'react'
import {  BrowserRouter,Routes, Route } from "react-router-dom";
import Top from './Componants/Top'
import Body from "./Componants/Body"
import Bottom from './Componants/Bottom'
import Signin from './Componants/Signin'
const App = () => {
  const [state,setState]=useState(false)
  return (
    <div>
      <div>
      <BrowserRouter >
      
        <Routes>
        
        <Route path="/" element={ <Top status={state} statusfunction={setState}/>} />
         
     
      <Route path="/Body" element={<Body />} />
      <Route path="/about" element={<Bottom/>} />
      <Route path="/Bottom" element={<Body/>} />
      <Route path='/Signin' element=  {(state)?
      <div><Top /></div> 
        :<Signin/>}/>
      
        </Routes>
      </BrowserRouter>
      
     
      
    </div>
    
     
     </div>
  )
}

export default App