
import { useState } from 'react';
import { readApiResponse } from '../api';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async (e) => {
  e.preventDefault();
  setErrorMessage('');
  try {
    const response = await fetch(
      'http://localhost:3000/api/user/login',
      {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      }
    );

    const data = await readApiResponse(response, 'Unable to login.');

    if (!response.ok) {
      setErrorMessage(data.message);
     if (data.message === 'Wrong password') {
    setPassword('');
      }
      return;
    }

    setErrorMessage('');
    onLogin(data.user);
    navigate('/');

  } catch (error) {
    console.log(error);
    setErrorMessage('Server connection failed');
  }
};

  return (
    <div className="login-container">
      <div className="login-box">

        <h1>Welcome Back!</h1>
        <p>Login to your Student Marketplace</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>
          {errorMessage && <p className="login-error">{errorMessage}</p>}
          <button type="submit">LOGIN</button>
        </form>

        <p className="signup-text">
          Don't have an account?
          <Link to="/signup"> Sign Up</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Login;
