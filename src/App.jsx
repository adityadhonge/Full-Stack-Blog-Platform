import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header/Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer/Footer'
import { useDispatch } from 'react-redux'
import authService from './Appwrite/authService'
import { logIn, logOut } from './Store/authSlice'


function App() {   // just store the current user in store

  const [loading , setLoading ] = useState(true)

  const dispatch = useDispatch()

  useEffect(()=>{


    authService.getUser()


    .then((userData)=>{

      if(userData){

        dispatch(logIn({userData}))
      }

      else{

        dispatch(logOut())
      }
    }
  
    )
    .finally(()=>{setLoading(false)})



  }, [dispatch])





  return !loading ?  (


      <div className='flex min-h-screen flex-col justify-between bg-gray-400'>

        <Header />

        <main className='w-full flex-1'>

        <Outlet />  


        </main>

        <Footer />

      </div>


   
  ):null
}

export default App
