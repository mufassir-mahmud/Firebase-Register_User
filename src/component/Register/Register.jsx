import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from '@firebase/auth';
import React, { useState } from 'react';
import { auth } from './../../firebase.init';
import { ToastContainer, toast, Bounce } from "react-toastify"
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router';
const Register = () => {
   
    const [success, setSuccess] = useState(false);
    const[show,setShow] = useState(false);
    const [errorMsg, setErrorMsg] = useState('')
    const handleRegister = e =>{
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;
    console.log(email,password);
    setSuccess(false)
    if(!terms){
      setErrorMsg('Please accept our terms');
      return
    }
    createUserWithEmailAndPassword(auth,email,password)
    .then(result =>{
        console.log(result.user);
        sendEmailVerification(auth.currentUser)
        .then(() =>{
        setSuccess(true)
        toast.success("✅ Registration successful!");
        setErrorMsg('');
        })
        const profile = {
          displayName : name,
          photoURL : photo
        }
        updateProfile(auth.currentUser,profile)
        .then(result =>{
          console.log(result)
        })
        .catch(error =>{
          console.log(error)
        })
        e.target.email.value = ""
        e.target.password.value = "" 
    })
    .catch(error =>{
        console.log(error)
        setErrorMsg(error.message)
    })
   }
    return (
        <div>
            <h2 className='text-3xl textce'>This is Register Page</h2>
            <div className='flex justify-center'>
               <form onSubmit={handleRegister}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend text-2xl text-center bg-cyan-200 p-4 rounded-2xl">Register</legend>
  <label className="label"> Name</label>
    <input type="text" placeholder="Name" name='name' className="input" />  
  <label className="label">Email</label>
  <input type="email" name="email" className="input" placeholder="Email" />
  <label className="label">Photo</label>
  <input type="file" name='photo' className="file-input file-input-ghost" />
<label className="label">Password</label>
  <label className="input validator">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <path
        d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
      ></path>
      <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
    </g>
  </svg>
  <input
    type={show ? 'text' : 'password'}
    required
    placeholder="Password"
    name='password'
    minlength="8"
    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
    title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
  />
  <button onClick={() => {setShow(!show)}}>
    {
      show ? <FaEyeSlash /> : <FaEye />
    }
    </button>
</label>
<p className="validator-hint hidden">
  Must be more than 8 characters, including
  <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
</p>

  <button className="btn btn-neutral mt-4" type='submit' >Register</button>

  <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-64 border p-4">
  
  <label className="label">
    <input type="checkbox"  className="checkbox"  name='terms'/>
    Accept Terms And Condition
  </label>
</fieldset>
<p className='text-sm'>Already Have an Account ? Please <Link className='text-blue-600 underline' to={"/login"}>Login</Link> </p>
 {
    success && <p>User Create Successfully</p>
 }
 {
  errorMsg && <p className="text-red-500 text-sm mt-2">{errorMsg}</p>
 }
</fieldset>
            </form> 
            </div>
            <ToastContainer position="top-center"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce} />
            
            
        
        <div>

          
        </div>

        
        </div>
    );
};

export default Register;