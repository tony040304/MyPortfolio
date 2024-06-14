import React from 'react';
import { DiAtom } from "react-icons/di";
import { MdDarkMode } from "react-icons/md";
import { PiSunDuotone } from "react-icons/pi";
import useTheme from '../Hook/useTheme';

const Welcome = () => {
  const [theme, handleChange] = useTheme('dark');

  return (
    <>
      <div className='Welcome'>
        <div className='WelcomeCard'>
          <div className='nameAndSwitch'>
            <h1>Antonio Torralba</h1>
            <div className='blackWhite'>
              <label className="switch">
                <span className="slider"><MdDarkMode /></span>
                <input type="checkbox" className="hidden-input" onChange={handleChange} checked={theme === 'dark'}  />
              </label>
              <label className="switch">
                <span className="slider"><PiSunDuotone /></span>
                <input type="checkbox" className="hidden-input" onChange={handleChange} checked={theme === 'light'}  />
              </label>
            </div>
          </div>
          <h3>Full-stack programmer</h3>
        </div>
        <div className='Data'>
          <ul>
            <p><DiAtom/></p>
            <li><h3 className='lih3'>My projects</h3></li>
            <li><h3 className='lih3'>Knowledge</h3></li>
            <li><h3 className='lih3'>Cv</h3></li>
            <li><h3 className='lih3'>Contact</h3></li>
          </ul>
        </div>
      </div>
      <div className='columnContainer'>
      <h3 className='MyInfo'>Hi my name is <br /> Antonio Torralba. <br/>
      I am 20 years old <br /> and I am from <br /> Rosario, Argentina. <br />
      I am studying <br /> to be a full-stack <br /> programmer at UTN (National Technological University).</h3>
    </div>
    </>
  );
}

export default Welcome;
