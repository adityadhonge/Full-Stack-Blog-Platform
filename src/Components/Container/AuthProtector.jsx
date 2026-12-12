import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function AuthProtector({children , authentication = true}) {

    const authStatus = useSelector((state)=>state.auth.status)

    const navigate=useNavigate()


    useEffect(() => {

        if (authentication && !authStatus) {

            navigate('/login')

        } else if (!authentication && authStatus) {

            navigate('/')
        }

        
    }, [authStatus, authentication, navigate])

   if (authentication && !authStatus) return <h1>....Loading...</h1>
   if (!authentication && authStatus) return <h1>....Loading...</h1>
   return <>{children}</>
}

export default AuthProtector
