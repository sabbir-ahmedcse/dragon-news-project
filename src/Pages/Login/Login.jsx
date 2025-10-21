import React, { use, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router'
import { AuthContext } from '../../Providar/AuthProvider'


const Login = () => {

  const [error, setError] = useState("")
  const { user,logIn } = use(AuthContext)

  const location = useLocation()
  const navigate = useNavigate()
  // console.log(location)

  const handleLogin =(e)=>{
    e.preventDefault()
     const email = e.target.email.value
     const password = e.target.password.value

     logIn(email,password)
     .then(result =>{
      // console.log(result.user)
      navigate(`${location.state? location.state : "/"}`)
     }).catch(error=>{
      console.log(error.message)
      setError(error.message)
     })
      
    
  }

  return (
    <div className="flex justify-center items-center py-10">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl p-5">
        <div className="card-body">
          <h2 className='text-center font-semibold text-[20px] '>Login your account</h2>
          <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
              {/* email */}
              <label className="label">Email</label>
              <input type="email"
                className="input"
                name='email'
                placeholder="Email" />

              {/* password */}
              <label className="label">Password</label>
              <input type="password"
                name='password'
                className="input"
                placeholder="Password" />

              <div><a className="link link-hover">Forgot password?</a></div>

              {
                error&& <p className=' text-red-500 text-center'>{error}</p>
              }
              <button type='submit' className="btn btn-neutral mt-4">Login</button>
              <p className='text-center font-semibold'>Don't Have An Account? {""}
                <NavLink to="/auth/register" className="text-red-500">Register</NavLink>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login