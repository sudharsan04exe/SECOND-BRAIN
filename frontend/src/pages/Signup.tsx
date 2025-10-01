import { useRef, useState } from 'react';
import axios from 'axios';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { BACKEND_URL } from '../config';
import { useNavigate, Link } from 'react-router-dom';

export function Signup() {
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function signup() {
    const username = usernameRef.current?.value;
    const password = passwordRef.current?.value;

    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await axios.post(BACKEND_URL + "/api/v1/signup", { 
        username, 
        password 
      });
      alert("You have signed up!");
      navigate("/signin");
    } catch (error: any) {
      setError('Username already exists or signup failed');
      console.error('Signup error:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center  bg-gray-400">
        <div className="p-8 bg-white rounded-lg border border-gray-200 max-w-sm w-full">
          <div className="w-full">
            <h2 className="text-center text-2xl">Signup</h2>
            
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
                onClick={signup} 
                variant="primary" 
                text={loading ? "Creating account..." : "Signup"} 
                loading={loading}
              />
            </div>
            
            <div className="pt-4 text-center">
              <span className="text-gray-600">Already have an account? </span>
              <Link 
                to="/signin" 
                className="text-purple-600 hover:text-purple-800 underline"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
