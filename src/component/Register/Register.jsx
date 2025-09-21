import React from 'react';

const Register = () => {
   const handleRegister = e =>{
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email,password)
   }
    return (
        <div>
            <h2 className='text-3xl'>This is Register Page</h2>
            <form onSubmit={handleRegister}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend text-2xl text-center">Login</legend>

  <label className="label">Email</label>
  <input type="email" name="email" className="input" placeholder="Email" />

  <label className="label">Password</label>
  <input type="password" name='password' className="input" placeholder="Password" />

  <button className="btn btn-neutral mt-4" type='submit'>Register</button>
</fieldset>
            </form>
            
        </div>
    );
};

export default Register;