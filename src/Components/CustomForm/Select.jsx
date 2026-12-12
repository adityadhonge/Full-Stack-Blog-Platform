import React, { forwardRef, useId } from 'react'

function Select({
    label,
    className='',
    options=[],
    ...props


},ref) {

    const id =useId()


  return (
    <div className='w-full '>

            {label && 
            
            <label 
            className=''
            htmlFor={id}
            >
                
                {label}
            
            </label>
            
            }
            <select 

            className={`${className} px-3 py-2 rounded-lg bg-white text-black outline-none

            focus:bg-gray-50 duration-200 border-gray-200 w-full`}

             id={id}

             {...props}

             ref={ref}

             >

                {options ?.map((opt)=>(

                    <option key={opt}
                    
                    value={opt}
                    
                    >
                        {opt}
                    
                    </option>


                ))}


            </select>
        
        </div>
  )
}

export default forwardRef(Select)
