
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { readApiResponse } from '../api';

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });
  const [passwordError, setPasswordError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

    if (name === 'password') {
      setPasswordError('');
    }
  };

 const handleSignup = async (e) => {
  e.preventDefault();
  const hasUppercase = /[A-Z]/.test(form.password);
  const hasSpecialCharacter = /[^A-Za-z0-9\s]/.test(form.password);

  if (!hasUppercase || !hasSpecialCharacter) {
    setPasswordError('Password must contain at least one uppercase letter and one special character.');
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/api/user/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
     body: JSON.stringify({
     ...form,
    terms: true
})
    });

    if (response.ok) {
      const data = await readApiResponse(response, 'Unable to sign up.');
      console.log(data);
      navigate('/login');
    } else {
      console.error('Error signing up:', response.status);
    }
  } catch (error) {
    console.error('Error signing up:', error);
  }
};

  return (
    <div className="signup-container">

      <div className="signup-box">

        <h1>Create Account</h1>
        <p>Join Student Marketplace Today!</p>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={form.password}
            onChange={handleChange}
            pattern="(?=.*[A-Z])(?=.*[^A-Za-z0-9\s]).*"
            title="Password must contain at least one uppercase letter and one special character"
            required
          />
          {passwordError && (
            <p className="password-error" role="alert">{passwordError}</p>
          )}
          <div>
           <input type="checkbox" name="terms" id="terms" className="form-checkbox text-red-500 focus:ring-red-500" required />
            <span className="ml-2 text-gray-700">I agree to the <a href="#" className="text-red-500 hover:underline">terms and conditions</a></span>
          </div>

          <button  type="submit">
            Sign Up
          </button>

        </form>

        <p className="login-text">
          Already have an account? <a href="/Login">Login</a>
        </p>

      </div>

    </div>
  );
}

export default Signup;

