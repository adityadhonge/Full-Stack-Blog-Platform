import React from 'react'

function Button(

    {

        children,
        type='submit',
        bgColor='bg-blue-600',
        textColor='text-white',
        className = '',
        ...props
    }

) {


  return (

    <button className={`px-4 py-2 rounded-lg ${className} ${bgColor}  ${textColor} pointer hover:opacity-80 transition-all duration-300 ease-in-out `}
    
    type={type}

    {...props}

    

    
    
    >

      {children}

    </button>
  )
}




export default Button
