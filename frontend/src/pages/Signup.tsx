import { useRef } from 'react';
import axios from 'axios';
import { Button } from '../components/Button'
import {Input} from '../components/Input'
import { BACKEND_URL } from '../config';
import { useNavigate } from 'react-router-dom';
export function Signup(){
    const usernameRef=useRef<any>('');
    const passwordRef=useRef<any>('');
    const navigate=useNavigate();
    async function signup(){
        const username=usernameRef.current?.value;
        const password=passwordRef.current?.value;
       await axios.post(BACKEND_URL + "/api/v1/signup", { username, password });
        alert("you have signed up!")
        navigate("/signin");
    }

    return(
         <>
         <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
            <div className="bg-white rounded border min-w-68">
                <div className='flex justify-start p-5 text-2xl'>Signup</div>
                <Input ref={usernameRef}placeholder="Username"></Input>
                <Input ref={passwordRef} placeholder="Password"></Input>
                <div className="flex justify-center pt-4 pb-2">
                    <Button onClick={signup}loading={false} variant="primary" text="Signup"/>
                </div>


            </div>

         </div>
         </>
    )
}