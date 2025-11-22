import React, { useContext } from 'react'
import { useState } from 'react'
import api from '../api/axios';
import { Authcontext } from '../components/context';

// to navigate programmatically to other page
import { useNavigate } from 'react-router-dom';


export default function Login() {
  const navigate = useNavigate();
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [signup,setSignup] = useState(false)
  const [error,setError] = useState('')
  // contextSApi
  const {isOpen,setIsopen} = useContext(Authcontext);

  const handleForm =async(e)=>{
    e.preventDefault();
    setError("")
   try {
    let endpoint = (signup) ? 'signup' :'login';
   const response = await api.post(`/${endpoint}`,{email,password})
   console.log(response.data)
   if(response){
    localStorage.setItem("token",response?.data?.token);
    localStorage.setItem("user",JSON.stringify(response.data.user)); 
    alert(`${signup ? 'signup' : 'login'} successfully`) ;
    navigate('/');
    setIsopen(false);
   }
   } catch (error) {
    setError(error.response?.data?.message|| 'somthing went wrong')
   }

    setPassword('');
    setEmail('');
   
  }
  return (
   <div className="backdrop" style={{backgroundColor: isOpen?"rgba(0, 0, 0, 0.5)": null}} onClick={(e)=>{
    e.isPropagationStopped();
    setIsopen(false)}}>
    {isOpen && <dialog open className='modal'onClick={(e)=> e.stopPropagation()}>
       <div style={{textAlign:"center"}}>
    
      {/* <dialog className='modal' open>
        <h1>hey bipesh</h1>
      </dialog> */}
      <form className="form" onSubmit={handleForm} >
        <div className="form-content">
        <label htmlFor="email"></label>
        <input type="email" id='email' value={email} placeholder='enter your email' maxLength={20} onChange={(e)=>setEmail(e.target.value)} />
        <br />
        <label htmlFor="password"></label>
        <input type="password" id='password' value={password} placeholder='enter your password' onChange={(e)=>setPassword(e.target.value)} />
        <br />
        <button type='submit'>{signup?'signUp' : 'Login'}</button>
        <br />
        <p onClick={()=>setSignup(prev=>!prev)}>{signup?'Already have an Account? Login' :`Haven't Register? signup`}</p>
        {error && <p style={{color:"red"}}>{error}</p>}
      </div>
      </form>

    </div>
    </dialog>
    }
   </div>
  )
}
