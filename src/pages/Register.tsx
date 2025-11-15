import React from "react";
import { Link, useNavigate } from "react-router";
import backgroundImg from "../assets/backgroudSignIn1.jpg";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useForm ,type SubmitHandler} from 'react-hook-form'
import { AuthApi } from "../features/api/AuthApi";
import {Toaster,toast} from"sonner"

type RegisterFormValues={
    first_name:string
    last_name:string 
    email:string
    phone_number:number 
    password:string
}
const Register: React.FC = () => {
    // rtk Query
    const[registerUser, {isLoading}]=AuthApi.useRegisterMutation();

    const{register ,handleSubmit,formState:{errors}} =useForm<RegisterFormValues>();
    const navigate=useNavigate();



    //HandleformSubmission
    const handleSubmitForm: SubmitHandler<RegisterFormValues> = async (data) => {
        try {
            const response = await registerUser(data).unwrap();
            console.log('Registration successful:', response);
            navigate('/login');
        } catch (error:any) {
            console.log('Registration unsuccessful', error);
            toast.error(error.data.error)

        }
    };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: `url(${backgroundImg}) center/cover no-repeat`,
      }}
    >
      <Navbar />
        <Toaster 
        position="top-right" richColors/>

      <div className="flex flex-grow items-center justify-center px-4 py-10 bg-black/50 backdrop-blur-sm">
        <div className="card w-full max-w-md bg-white/20 shadow-2xl border border-white/30 backdrop-blur-md">
          <div className="card-body">
            <h2 className="text-3xl font-bold text-center text-white mb-2">
              Join Us
            </h2>
            <p className="text-center text-gray-200 mb-6">Create an account</p>

            <form onSubmit={handleSubmit (handleSubmitForm)}
            className="flex flex-col gap-4">
              <div>
                <label className="label">
                  <span className="label-text text-white font-semibold">
                    first_name *
                  </span>
                </label>
                <input 
                {...register ('first_name',{required:"First Name required" ,minLength:{value:3, message:"First Name must have 3 characters"}} ) }
                  type="text"
                  placeholder="Enter your first name"
                  className="input input-bordered w-full bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
                  {errors.first_name && (
                  <p style={{color:'red'}}>{errors.first_name.message}</p>
                )}
                <div>
                <label className="label">
                  <span className="label-text text-white font-semibold">
                    last_name *
                  </span>
                </label>
                <input 
                {...register ('last_name',{required:"last Name required" ,minLength:{value:4, message:"last Name must have 4 characters"}} ) }
                  type="text"
                  placeholder="Enter your last name"
                  className="input input-bordered w-full bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
                  {errors.last_name && (
                  <p style={{color:'red'}}>{errors.last_name.message}</p>
                )}

              <div>
                <label className="label">
                  <span className="label-text text-white font-semibold">
                    Email *
                  </span>
                </label>
                <input
                {...register('email',{required :"Email Required", pattern:{value: /^\S+@\S+$/i,message:"Invalid email address"}})}
                  type="email"
                  placeholder="Enter your email"
                  className="input input-bordered w-full bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
                  {errors.email &&(
                  <p style={{color:'red'}}>{errors.email.message}</p>
                )}
                <div>
                <label className="label">
                  <span className="label-text text-white font-semibold">
                    phone_number *
                  </span>
                </label>
                <input 
                {...register ('phone_number',{required:"phone_number required" ,minLength:{value:10, message:"Phone_number must have 10 numbers"}} ) }
                  type="text"
                  placeholder="Enter your Phone_number"
                  className="input input-bordered w-full bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
                  {errors.phone_number && (
                  <p style={{color:'red'}}>{errors.phone_number.message}</p>
                )}

              <div>
                <label className="label">
                  <span className="label-text text-white font-semibold">
                    password *
                  </span>
                </label>
                <input 
                {...register("password",{required:"Pasword required", minLength:{value:5 ,message:"Password must  have 5 characters"}})}
                  type="password"
                  placeholder="Enter your password"
                  className="input input-bordered w-full bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
              {errors.password &&(
                <p style={{color:'red'}}>{errors.password.message}</p>
              )}
              

              <button
                type="submit"
                className="btn btn-secondary w-full mt-4 hover:scale-105 transition-transform duration-300"
              >
                Create Account
              </button>
            </form>

            <div className="text-center mt-6">
              <h3 className="text-gray-200 mb-2">
                Already have an account?
              </h3>
              <Link to="/login">
                <button className="btn btn-outline btn-info w-full hover:bg-info hover:text-white">
                  Login
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Register;
