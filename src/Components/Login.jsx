import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import Input from "./CustomForm/Input";
import Button from "./CustomForm/Button";
import authService from "../Appwrite/authService";
import { logIn, logOut } from "../Store/authSlice";
import { Link, useNavigate } from "react-router-dom";
import Logo from "./Container/Logo";

function Login() {


  const [error , setError] = useState('')

  const { register, handleSubmit ,formState:{errors} } = useForm();

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleLogin = async (data) => {
    

    try {

        setError('')
      const session = await authService.login(data);

      if (session) {
        authService
          .getUser()

          .then((userData) => {
            if (userData) {
              dispatch(logIn({ userData }));

              navigate("/");
            } else {
              dispatch(logOut());

              setError("Unable to log in. Please try again.");
            }
          });
      }
    } catch (err) {

        setError(err.message)

        console.log("Login Component Error");
        
     
    }
  };

  return (
    <div className="flex items-center justify-center w-full">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border shadow-lg border-black/10`}
      >
        <div className="mb-2 flex justify-center ">
          <span className="inline-block w-full max-w-[100px]">
            <Logo width="100px" />
          </span>
        </div>

        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign In to Your Account
        </h2>

        <p className="mt-2 text-center text-base text-black/60">
          don&apos;t have any account ?&nbsp;
          <Link
            to="/signup"
            className="font-medium text-blue-600 transition-all duration-200 hover:underline"
          >
            SignUp
          </Link>
        </p>

        {error &&  <p className="mt-1 text-sm text-center text-red-600 ">{error}</p>}

       

        <form onSubmit={handleSubmit(handleLogin)}>
          <div className="space-y-5">
            <Input
              label="Email : "
              type="email"
              placeholder="Enter your Email  : "
              {...register("email", {
                required: true,
                pattern:{
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message:"Invalid Email Address"
                }
              })}

            />
             {errors.email && <p className="mt-1 text-sm text-red-600" role="alert">{errors.email.message}</p>}
            <Input
              label=" Password : "
              type="password"
              placeholder="Enter Password : "
              {...register("password", {
                required: true,
                pattern:{
                        value: 8,
                        message: "Password must be at least 8 characters"
                }
              })}
            />
             {errors.password && <p className="mt-1 text-sm text-red-600" role="alert">{errors.password.message}</p>}

            <Button type="submit" className="w-full">
              Sign In
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
