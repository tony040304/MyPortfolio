import React from 'react'
import '../Style/NavBar.css'
import useTheme from '../Hook/useTheme'
import { MdDarkMode } from "react-icons/md";
import { PiSunDuotone } from "react-icons/pi";


const NavBar = () => {
    const [theme, handleChange] = useTheme('');
  return (
    <div>
            <div className='blackWhite'>
                <label className="switch">
                    <span className="slider"><MdDarkMode /></span>
                    <input 
                        type="checkbox" 
                        className="hidden-input" 
                        onChange={() => handleChange('dark')} 
                        checked={theme === 'dark'}  
                    />
                </label>
                <label className="switch">
                    <span className="slider"><PiSunDuotone /></span>
                    <input 
                        type="checkbox" 
                        className="hidden-input" 
                        onChange={() => handleChange('light')} 
                        checked={theme === 'light'}  
                    />
                </label>
            </div>
        </div>
    );
}
export default NavBar