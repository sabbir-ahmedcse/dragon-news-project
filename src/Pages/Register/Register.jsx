import React, { use, useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { AuthContext } from '../../Providar/AuthProvider'

const Register = () => {

  const [errorPassword, setErrorPassword] = useState("")
  const { createUser, setUser, updateUser } = use(AuthContext)

  const navigate = useNavigate()


  const handleRegister = (e) => {
    e.preventDefault()

    const name = e.target.name.value
    const photo = e.target.photo.value
    const email = e.target.email.value
    const password = e.target.password.value
    // console.log(name, photo, email, password)

    if (password.length < 8) {
      setErrorPassword("Password must be at least 8 characters long.");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setErrorPassword("Password must contain at least one uppercase letter.");
      return;
    }
    if (!/\d/.test(password)) {
      setErrorPassword("Password must contain at least one number.");
      return;
    }
    if (!/[!@#$%^&*]/.test(password)) {
      setErrorPassword("Password must contain at least one special character (!@#$%^&*).");
      return;
    }
    createUser(email, password)
      .then(result => {
        const user = result.user

        updateUser({displayName : name, photoURL: photo})
        .then(()=>{
            setUser({...user, displayName : name, photoURL: photo})
            navigate("/")
        }).catch(error=>{
          console.log(error)
           setUser(user)
        })

      
      }).catch(error => {
        console.log(error.message)
      })

  }
  return (
    <div className="flex justify-center items-center py-10">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl p-5">
        <div className="card-body ">
          <h2 className='text-center font-semibold text-[20px] '>Register your account</h2>
          <form onSubmit={handleRegister}>

            <fieldset className="fieldset">
              {/* name */}
              <label className="label">Name</label>
              <input type="text" name='name' className="input" placeholder="Name" />
              {/* photo url */}

              <label className="label">Photo Url</label>
              <input type="text" className="input" name='photo' placeholder="Photo Url" />

              {/* email */}
              <label className="label">Email</label>
              <input type="email" className="input" name='email' placeholder="Email" required />

              {/* password */}
              <label className="label">Password</label>
              <input type="password" className="input" name='password' placeholder="Password" required />
              {
                errorPassword && <p className='text-red-500'>{errorPassword}</p>
              }

              <button type='submit' className="btn btn-neutral mt-4">Register</button>
              <p className='text-center font-semibold'>Allready Have An Account? {""}
                <NavLink to="/auth/login" className="text-red-500">Login</NavLink>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register