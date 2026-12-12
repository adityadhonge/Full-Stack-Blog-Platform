import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import authService from '../Appwrite/authService'
import { logIn } from '../Store/authSlice'
import Input from './CustomForm/Input'
import Button from './CustomForm/Button'
import Logo from './Container/Logo'




function SignUp() {

    const [error , setError] = useState('')

    const navigate =useNavigate()

    const dispatch =useDispatch()

    const {register , handleSubmit , formState: {errors}}  = useForm()

    const handler= async(data)=>{

        try{

            const session = await  authService.signUp(data)

            if(session){


                authService.getUser().then(
                    (userData)=>{

                        if(userData){

                            dispatch(logIn({userData}))

                            navigate('/')
                        }
                    }
                ).catch((err)=>setError(err))
            }else{

                setError('SOMETHING WENT WRONG :=> TRY AGAIN AFTER SOME TIME ')
            }


        }catch(err){

            setError(err.message)
        }
 

        
       

    }
  return (
   <div className="flex items-center justify-center">
            <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
            <div className="mb-2 flex justify-center">
                    <span className="inline-block w-full max-w-[100px]">
                        <Logo width="100%" />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-bold leading-tight">Sign up to create account</h2>
                <p className="mt-2 text-center text-base text-black/60">
                    Already have an account?&nbsp;
                    <Link
                        to="/login"
                        className="font-medium text-blue-600 transition-all duration-200 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>
                {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

                <form noValidate onSubmit={handleSubmit(handler)}>
                    <div className='space-y-5'>
                        <div>
                            <Input
                            label="Full Name: "
                            placeholder="Enter your full name"
                            {...register("name", {
                                required: "Name is required",
                            })}
                            />
                            {errors.name && <p className="mt-1 text-sm text-red-600" role="alert">{errors.name.message}</p>}
                        </div>
                        <div>
                            <Input
                            label="Email: "
                            placeholder="Enter your email"
                            type="email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Enter a valid email address",
                                },
                            })}
                            />
                            {errors.email && <p className="mt-1 text-sm text-red-600" role="alert">{errors.email.message}</p>}
                        </div>
                        <div>
                            <Input
                            label="Password: "
                            type="password"
                            placeholder="Enter your password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 8,
                                    message: "Password must be at least 8 characters",
                                },
                            })}
                            />
                            {errors.password && <p className="mt-1 text-sm text-red-600" role="alert">{errors.password.message}</p>}
                        </div>
                        <Button type="submit" className="w-full">
                            Create Account
                        </Button>
                    </div>
                </form>
            </div>

    </div>
  )
}

export default SignUp
