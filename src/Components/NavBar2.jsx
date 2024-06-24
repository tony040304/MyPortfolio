import React from 'react'
import { useNavigate } from 'react-router-dom'
import { TbArrowBackUp } from "react-icons/tb";
import NavBar from './NavBar';

const NavBar2 = () => {
    const nav = useNavigate('')
    
    const GoBack=()=>{
        nav("..", { relative: "path" });
    }
  return (
    <div>
        <NavBar/>
        <div className='blackWhite'>
        <span className="slider"><TbArrowBackUp onClick={GoBack} /></span>
        </div>
    </div>
  )
}

export default NavBar2