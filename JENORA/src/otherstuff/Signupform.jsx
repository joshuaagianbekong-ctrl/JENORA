import { useState } from 'react';
import { useForm } from 'react-hook-form';

export function SignupForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  function onSubmit(data) {
    alert(`submitted with Email: ${email} and password: ${password} `)
  }

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h1>Sign Up</h1>
 <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Email: 
            <brt /> 
            <input
              type="email"
              placeholder="you@email.com"
              style={{marginLeft: ".5rem"}}
              {...register("email", {required: "Email is required"})}
            />
          </label>
          {errors.email && <p style={{ color: "crimson" }}>{errors.email.message}</p>}
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>
            Password:
            <input
              type="password"
              placeholder="************"
              style={{marginLeft: ".5rem"}}
              {...register("password", {required: "password is required", minLength: {
                value: 4,
                message: "Password must be at least 4 char"
              },
            maxLength:{
                value: 12,
                message: "Password must be greater than 12 chars"
            }})}
            />
          </label>
          {errors.password && <p style={{ color: "crimson" }}>{errors.password.message}</p>}
        </div>

        <div style={{ marginTop: "1rem" }}>
          <button type="submit">Create Account</button>
        </div>
      </form>
    </div>
  );
}

export default SignupForm;