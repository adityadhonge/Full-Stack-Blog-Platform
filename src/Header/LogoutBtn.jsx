import React from 'react'
import { useDispatch } from 'react-redux'
import { logOut } from '../Store/authSlice'
import authService from '../Appwrite/authService'
import { useNavigate } from 'react-router-dom'

function LogoutBtn() {

    const navigate = useNavigate()

    const dispatch = useDispatch()

    const logOutHandler = ()=>{

        authService.logout().then(

            ()=>{ dispatch(logOut()) }
        )

        navigate('/login')
        

       
    }

  return (
      <button className='
    inline-block px-6 py-2 text-slate-700 duration-200 font-medium cursor-pointer hover:bg-blue-100 hover:text-blue-600 rounded-full'
    
    onClick={logOutHandler}>

    LogOut

    </button>
  )


      
  
}

export default LogoutBtn
