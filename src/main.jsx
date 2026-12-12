import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import authStore from './Store/authStore.js'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AuthProtector from './Components/Container/AuthProtector.jsx'
import Home from './Components/Pages/Home.jsx'
import LoginPage from './Components/Pages/LoginPage.jsx'

import AllPosts from './Components/Pages/AllPosts.jsx'
import AddPost from './Components/Pages/AddPost.jsx'
import EditPost from './Components/Pages/EditPost.jsx'
import Post from './Components/Pages/Post.jsx'
import SignUpPage from './Components/Pages/SignUpPage.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {
            path: "",
            element: < Home />,
        },
        {
            path: "/login",
            element: (
                <AuthProtector authentication={false}>
                    <LoginPage />
                </AuthProtector>
            ),
        },
        {
            path: "/signup",
            element: (
                <AuthProtector authentication={false}>
                    <SignUpPage />
                </AuthProtector>
            ),
        },
        {
            path: "/all-posts",
            element: (
                <AuthProtector authentication>
                    {" "}
                    < AllPosts />
                </AuthProtector>
            ),
        },
        {
            path: "/add-post",
            element: (
                <AuthProtector authentication>
                    {" "}
                    <AddPost />
                </AuthProtector>
            ),
        },
        {
            path: "/edit-post/:slug",
            element: (
                <AuthProtector authentication>
                    {" "}
                    <EditPost />
                </AuthProtector>
            ),
        },
        {
            path: "/post/:slug",
            element: <Post />,
        },
    ],
},
])

createRoot(document.getElementById('root')).render(


  <StrictMode>

    
    <Provider store={authStore} >

      <RouterProvider router={router} />
      

    </Provider>
  
  </StrictMode>,
)
