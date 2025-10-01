import { useRef } from 'react';
import { Button } from '../components/Button'
import {Input} from '../components/Input'
import axios from 'axios';
import { BACKEND_URL } from '../config';
import { Link, useNavigate } from 'react-router-dom';
export function Signin(){
    const usernameRef=useRef<any>('');
    const passwordRef=useRef<any>('');
    const navigate=useNavigate();
    
    async function signin(){
        const username=usernameRef.current?.value;
        const password=passwordRef.current?.value;
        const response= await axios.post(BACKEND_URL + "/api/v1/signin",{
            username,
            password
        })
        const jwt=response.data.token;
        localStorage.setItem("token",jwt);
        alert("you have logged in");
        navigate("/dashboard");

    }
    return(
         <>
         <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
            <div className="bg-white rounded border min-w-68">
                <div className='flex justify-start p-5 text-2xl'>Signin</div>
                <Input ref={usernameRef} placeholder="Username"></Input>
                <Input ref={passwordRef} placeholder="Password"></Input>
                <div className="flex justify-center pt-4">
                    <Button onClick={signin} loading={false} variant="primary" text="Signin"/>
                </div>
                <div className="pt-4 text-center p-3">
            <span className="text-gray-600">Don't have an account? </span>
            <Link 
              to="/signup" 
              className="text-purple-600 hover:text-purple-800 underline"
            >
              Sign-up
            </Link>
          </div>


            </div>

         </div>
         </>
    )
}