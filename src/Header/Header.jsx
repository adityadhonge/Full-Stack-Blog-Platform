import React from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import LogoutBtn from './LogoutBtn'
import Logo from '../Components/Container/Logo'
import Container from '../Components/Container/Container'

function Header() {

    const navigate =useNavigate();

    const authStatus = useSelector((state)=>state.auth.status)

    const navItems = [
        {
            name:'Login',
            slug:'/login',
            status:!authStatus

        },
       
        {
            name:'Addpost',
            slug:'/add-post',
            status:authStatus

        },
        {
            name:'Allpost',
            slug:'/all-posts',
            status:authStatus

        },
        {
            name:'SignUp',
            slug:'/signup',
            status:!authStatus

        },

        {
            name:'Home',
            slug:'/',
            status:true

        },
    
    ]

  return (
    <header className='w-full py-3 shadow bg-white '>
      <Container>
        <nav className='flex'>
          <div className='mr-4'>
            <Link to='/'>
              <Logo width='70px'   />

              </Link>
          </div>
          <ul className='flex ml-auto'>
            {navItems.map((item) => 
            item.status ? (
              <li key={item.name}>
                <button
                onClick={() => navigate(item.slug)}
                className="inline-block px-6 py-2 duration-200 text-slate-700 font-medium cursor-pointer hover:bg-blue-100 hover:text-blue-600 rounded-full"
                >{item.name}</button>
              </li>
            ) : null
            )}

            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
        </Container>
  </header>
  )
}

export default Header
