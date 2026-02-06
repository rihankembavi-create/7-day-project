import React from 'react'
import { useState } from 'react'
export const App = () => {
  const[state,setStatus]=useState(value)
  return (
    <div>
      <button onClick={()=>setStatus(state+1)}>Increase</button>
      <button onClick={()=>setStatus(state-1)}>Increase</button>
      <button onClick={()=>setStatus(0)}>Increase</button>
    </div>
  )
}
