import React, { useState } from 'react'

export default function Dipendra() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className='container'>
      <div className='form-container'>

        <div className='form-toggle'>
          <button 
            className={isLogin ? 'active' : ""} 
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button 
            className={!isLogin ? 'active' : ""} 
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        
        {isLogin ? (
          <form className='form'>
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
          </form>
        ) : (
          
        
          <form className='form'>

            First Name:<input type="text" placeholder="First Name" required />
           Last Name: <input type="text" placeholder="Last Name" required />
           Email: <input type="email" placeholder="Email" required />
           Phone Number: <input type="text" placeholder="Phone Number" required />
            Password<input type="password" placeholder="Password" required />
           Confirm Password <input type="password" placeholder="Confirm Password" required />
            <button type="submit">Sign Up</button>
          </form>
        )}

      </div>
    </div>
  )
}