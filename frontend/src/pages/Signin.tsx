import { useRef, useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import axios from 'axios';
import { BACKEND_URL } from '../config';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Signin() {
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  
  async function signin() {
    const username = usernameRef.current?.value;
    const password = passwordRef.current?.value;

    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post(BACKEND_URL + "/api/v1/signin", {
        username,
        password
      });
      
      const jwt = response.data.token;
      if (jwt) {
        login(jwt); // This will automatically navigate to dashboard
      } else {
        setError('Invalid credentials');
      }
    } catch (error: any) {
      setError('Invalid username or password');
      console.error('Signin error:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-400">
        <div className="p-8 bg-white rounded-lg border border-gray-200 max-w-sm w-full">
          <div className="w-full">
            <h2 className="text-center text-2xl">Signin</h2>
            
            {error && (
              <div className="text-red-500 text-sm mb-4 text-center">
                {error}
              </div>
            )}
            
            <div className="pt-2">
              <Input ref={usernameRef} placeholder="Username" />
            </div>
            <div className="pt-4">
              <Input ref={passwordRef} placeholder="Password" type="password" />
            </div>
            <div className="pt-4">
              <Button 
                onClick={signin} 
                variant="primary" 
                text={loading ? "Signing in..." : "Signin"} 
                loading={loading}
              />
            </div>
            
            <div className="pt-4 text-center">
              <span className="text-gray-600">Don't have an account? </span>
              <Link 
                to="/signup" 
                className="text-purple-600 hover:text-purple-800 underline"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
