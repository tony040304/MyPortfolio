import React from 'react';
import '../Style/Welcome.css'
import { DiAtom } from "react-icons/di";
import { useNavigate } from 'react-router-dom';
import NavBar from './NavBar';

const Welcome = () => {
  const navigate = useNavigate('')

  const GitHub =()=>{
    window.open("https://github.com/tony040304", "blank")
  }

  const CV =()=>{
    window.open("https://online.publuu.com/554782/1247110", "blank")
  }

  const Knowledge =()=>{
    navigate('/knowledge')
  }

  const Contact =()=>{
    navigate('/contact')
  }
  return (
    <>
      <div className='Welcome'>
        <div className='WelcomeCard'>
          <div className='nameAndSwitch'>
            <h1>Antonio Torralba</h1>
            <NavBar/>
          </div>
          <h3>Full-stack programmer</h3>
        </div>
        <div className='Data'>
          <ul>
            <p><DiAtom/></p>
            <li><h3 className='lih3' onClick={()=>GitHub()}>My projects</h3></li>
            <li><h3 className='lih3' onClick={Knowledge}>Knowledge</h3></li>
            <li><h3 className='lih3' onClick={CV}>Cv</h3></li>
            <li><h3 className='lih3' onClick={Contact}>Contact</h3></li>
          </ul>
        </div>
      </div>
      <div className='columnContainer'>
      <h3 className='MyInfo'>Hi my name is Antonio Torralba.
      I am 20 years old and I am from Rosario, Argentina.
      I am studying to be a full-stack programmer at UTN (National Technological University).</h3>
    </div>
    </>
  );
}

export default Welcome;
