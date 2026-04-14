import React, { useState } from 'react';
import { insforge } from './insforge';
import './Login.css';

export default function Login({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Verification code stage
  const [needsVerification, setNeedsVerification] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');

  const handleGoogleLogin = async () => {
    setLoading(true);
    setErrorMsg('');
    const { error } = await insforge.auth.signInWithOAuth({
      provider: 'google',
      redirectTo: window.location.href.split('?')[0].replace(/\/$/, '') + '/'
    });
    if (error) {
       setErrorMsg(error.message);
       setLoading(false);
    }
    // if successful, the page redirects automatically.
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    
    const { data, error } = await insforge.auth.signUp({
      email,
      password
    });

    if (error) {
      setErrorMsg(error.message);
    } else if (data?.requireEmailVerification) {
      setSuccessMsg('Verification code sent! Please check your email and enter the code below.');
      setNeedsVerification(true);
    } else {
      // If code verification is off or magically done, they are logged in if there's a token, or just created.
      if (data?.accessToken && onLogin) {
         onLogin(data.user);
      } else {
         setSuccessMsg('Account created successfully! You can now log in.');
         setIsSignUp(false);
      }
    }
    setLoading(false);
  };

  const handleVerifyEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    const { data, error } = await insforge.auth.verifyEmail({
      email,
      otp: verificationCode
    });

    if (error) {
      setErrorMsg(error.message || 'Invalid verification code');
      setLoading(false);
    } else {
      // Verified and automatically saved the session!
      if (onLogin && data?.user) {
        onLogin(data.user);
      }
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    const { data, error } = await insforge.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      setErrorMsg(error.message);
      if (error.statusCode === 403) {
        // Not verified.
        setNeedsVerification(true);
        setIsSignUp(true); 
        setSuccessMsg("Please verify your email to log in.");
      }
    } else {
      if (onLogin && data?.user) {
        onLogin(data.user);
      }
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="var(--text-primary)">
             <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM15.5 13C14.67 13 14 12.33 14 11.5C14 10.67 14.67 10 15.5 10C16.33 10 17 10.67 17 11.5C17 12.33 16.33 13 15.5 13ZM12 17L8.5 13V12L10.5 12V10L14.5 14L12 17Z" />
          </svg>
        </div>
        
        <h2 className="login-title">
          {needsVerification ? 'Verify your email' : (isSignUp ? 'Create an account' : 'Sign in to continue')}
        </h2>
        <p className="login-subtitle">
           {needsVerification 
              ? 'We sent a 6-digit code to your email.'
              : (isSignUp 
                 ? 'Enter your details below to create your account' 
                 : 'Please sign in to access the App & Game library')
           }
        </p>

        {errorMsg && <div className="error-message">{errorMsg}</div>}
        {successMsg && <div className="success-message">{successMsg}</div>}

        {needsVerification ? (
          <form onSubmit={handleVerifyEmail} className="login-form">
            <div className="input-group">
              <input 
                type="text" 
                placeholder="6-Digit Verification Code" 
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                required
                maxLength={6}
              />
            </div>
            <button type="submit" className="btn-solid" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify'}
            </button>
            <div style={{ marginTop: '16px', textAlign: 'center' }}>
               <a onClick={() => setNeedsVerification(false)} style={{cursor: 'pointer', fontSize: '13px'}}>Go back</a>
            </div>
          </form>
        ) : isSignUp ? (
          <form onSubmit={handleSignUp} className="login-form">
            <div className="input-group">
              <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-solid" disabled={loading}>
              {loading ? 'Creating...' : 'Sign Up'}
            </button>
            
            <div className="divider">
              <span>Or log in with</span>
            </div>

            <button type="button" className="btn-outline google-btn" onClick={handleGoogleLogin} disabled={loading}>
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="18px" height="18px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
               Google
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignIn} className="login-form">
            <div className="input-group">
              <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-solid" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <div className="divider">
              <span>Or log in with</span>
            </div>

            <button type="button" className="btn-outline google-btn" onClick={handleGoogleLogin} disabled={loading}>
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="18px" height="18px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
               Google
            </button>
          </form>
        )}

        <div className="login-footer">
          {isSignUp ? (
            <span>Already have an account? <a onClick={() => setIsSignUp(false)}>Log in</a></span>
          ) : (
            <span>Don't have an account? <a onClick={() => setIsSignUp(true)}>Sign Up</a></span>
          )}
        </div>
      </div>
    </div>
  );
}
