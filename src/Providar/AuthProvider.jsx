import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth'
import React, { createContext, useEffect, useState } from 'react'
import { auth } from '../Firebase/Firebase.init'
 
export const AuthContext = createContext()

const AuthProvider = ({children}) => {
    const [user, setUser] =useState(null)
    const [loader, setLoader] =useState(true)

    // console.log(user)

    const createUser = (email, password)=>{
        setLoader(true)
       return createUserWithEmailAndPassword(auth, email, password)
        
    }

    const logOut = ()=>{
        return signOut(auth)
    }

   const logIn =(email, password)=>{
    setLoader(true)
    return signInWithEmailAndPassword(auth, email, password )
   }

   const updateUser = (updateData)=>{
    return updateProfile(auth.currentUser, updateData)
   }

    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth, (user)=>{
            setUser(user)
            setLoader(false)
        });
        return ()=>{
            unSubscribe()
        }
    },[])
 
    const userInfo ={
   updateUser,
    loader,  
     user,
     createUser,
     setUser,
     logOut,
     logIn
    }
  
  return <AuthContext value={userInfo}>{children}</AuthContext>
}

export default AuthProvider