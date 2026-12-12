import React from 'react'

import storage from '../../Appwrite/storage'
import { Link } from 'react-router-dom'



function Postcard( {$id , featuredImage,title }) {   // id is slug 

  return (

    <Link to={`/post/${$id}`}>

        <div className='w-full bg-gray-100 rounded-xl p-4  hover:shadow-lg duration-200 cursor-pointer'>

            <div className='w-full justify-center mb-4'>

                <img src={storage.getFilePreview(featuredImage)} alt={title} 
                
                className='h-48 w-full object-cover rounded-xl'/>

            </div>

            <h2

            className='text-xl font-bold'
            style={{ color: "#111827" }}>{title}
            
            </h2>

            
        </div>
        
    </Link>
  
  )
}

export default Postcard
