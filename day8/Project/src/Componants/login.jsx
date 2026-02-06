import React from 'react'
import './all.css'

const login = ({status,statusfunction}) => {
  return (
    <div className='main-parent'>
      <div>
        <h1>Kle college</h1>
      </div>

      <div>
        <ol className='listitems'>
            <li>Explore college</li>
            <li>Contact us</li>
            <li><button className='Login-style'  onClick={()=>statusfunction(!status)}
            >{(status)?"Logout":"Login"}</button></li>
        </ol>
      </div>

    </div>
  )
}
export default login