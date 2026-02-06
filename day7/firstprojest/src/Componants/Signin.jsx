import React from 'react'
import './Top.css'
const Signin = () => {
  return (
    <div >
        <div className='sign-box-main-div'>
            <div className='sign-box'>
                <h1 className='sign-h1tag'>Sign in</h1>
                <p className='sign-ptag'>We need to send a One Time Password to your phone to help us keep your
                    account safe.</p>
                <label htmlFor="" className='Mobile-number'> <b>Mobile Number</b></label> 
                <input className='signin-text-box' type="number"  placeholder='+91'/><br />
                <button className='signin-button-box'>Send One Time Password(OTP)</button>
            </div>
        </div>
    </div>
  )
}

export default Signin