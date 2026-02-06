import React from 'react'
import './Top.css'
import { Link } from "react-router-dom";

const Top = ({status,statusfunction}) => {
  return (
    <div>
        <div>
            <div className='firstdiv'>
                <img className='logoimg' src="https://upload.wikimedia.org/wikipedia/commons/c/c5/Pizza_Hut_2025.svg" alt="" />
                
                
                <div className='linked-dev'>
                   <Link to="/Body">home</Link>
                        <Link to="/about">Order Here</Link>
                             <Link to="/Bottom">Help</Link>
                          <Link to="/signin"> <p style={{cursor:"pointer"}} onClick={()=>statusfunction(!status)}>{(status)?"Signin":"Signout"}</p></Link>
                    {/* <p style={{cursor:"pointer"}} onClick={()=>statusfunction(!status)}>{(status)?"Signout":"Signin"}</p> */}

                </div>
                 
            </div>
        </div>
        <div>
              <img className='body-image' src="https://www.pizzahut.co.in/order/images/backgrounds/in/en-IN/home-bg-md.4a70860e8324439d1feba7b7c75c1261.jpg" alt="" />
              <h1>Our Most Popular Deal</h1>
              <div>
                    <div className="mainbox1">   
                          <div className="box">
                                <img className='image' src="https://api.pizzahut.io/v1/content/en-in/in-1/images/promo/hut125.b6a424d70f88704391dcf62f4c1f570b.1.jpg" alt="" />
                          </div>
                          <div className="box">
                                <img className='image' src="https://api.pizzahut.io/v1/content/en-in/in-1/images/promo/hut100.71f63aeb63db2820eb370c85a0fdc830.1.jpg" alt="" />
                          </div>
                    </div>
                    <br /><br /><br />
                          <div>
                                <button className='second-button'>View all details</button>
                          </div>
                    
              </div>
                <br /><br /><br />
        </div>
        
        <div className='bottom-info'>
        <div className='order-list'>
            <div className='orders'>
                <h1>Order Now</h1>
                <ul>
                    <li>Deals</li>
                    <li>Pizza</li>
                    <li>Sides</li>
                    <li>Drinks</li>
                    <li>Desserts</li>
                </ul>
            </div>
            <div className='orders'>
                <h1>About</h1>
                <ul>
                    <li>About us</li>
                    <li>Contactless delivery</li>
                    <li>Nutrition</li>
                    <li>Career</li>
                </ul>
            </div>
             <div className='orders'>
                <h1>Our Policies</h1>
                <ul>
                    <li>Privacy</li>
                    <li>Terms & Conditions</li>
                    <li>Responsible disclosure</li>
                    <li>FAQs & Help</li>
                </ul>
            </div>
             <div className='orders'>
                <h1>Visit Pizza Hutt</h1>
                <ul>
                    <li>Locate a store</li>
                    <li>Global Blog</li>
                </ul>
            </div>
        </div>
        <div>
            <div className='link-os-div'>
                <img src="https://www.pizzahut.co.in/order/images/icons/app-store-ios.fd6d0921ff522febd6e2a4c2fab9af72.svg" alt="" />
                <img className='link-os' src="https://www.pizzahut.co.in/order/images/icons/app-store-google-play.b1ffb9f40420b63efe43e34f60bfb682.png" alt="" />
            </div>
        </div> 
       
    </div>
    </div>

   
  )
}

export default Top