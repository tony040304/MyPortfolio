import React, {useState} from 'react';
import '../Style/Welcome.css'
import { DiAtom } from "react-icons/di";
import { GoChevronRight, GoChevronDown } from "react-icons/go";
import { useNavigate } from 'react-router-dom';
import NavBar from './NavBar';


const Welcome = () => {
  const navigate = useNavigate('')
  const [isInfoVisible, setIsInfoVisible] = useState(false);
  const [isProjectsVisible, setIsProjectsVisible] = useState(false);

  const toggleInfo = () => {
    setIsInfoVisible(!isInfoVisible);
  };

  const handleMouseLeave = () => {
    setTimeout(() => {
      setIsProjectsVisible(false);
    }, 200);
  };

  const handleClic = () => {
    setIsProjectsVisible(!isProjectsVisible)
  };

  const Freelance =()=>{
    navigate('/freelance')
  }
  const University =()=>{
    navigate('/university')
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
        <div className='divNav'>
          <NavBar/>
        </div>
        <div className='WelcomeCard'>
          <div className='nameAndSwitch'>
            <h1>Antonio Torralba</h1>
          </div>
          <h3 className='fullStack'>Full-stack programmer</h3>
        </div>
        <div className='Data'>
          <ul>
            <p><DiAtom/></p>
            <div onMouseEnter={()=>setIsProjectsVisible(!isProjectsVisible)} onMouseLeave={()=>handleMouseLeave} onClick={handleClic} style={{width: 'fit-content'}}>
              <li className='Projects'><h3 className='lih3'>Projects</h3>
              {isProjectsVisible && (
                <ul className='ulProjects' onMouseEnter={() => setIsProjectsVisible(true)} 
                onMouseLeave={() => setIsProjectsVisible(false)}>
                  <li className='liProjects'onClick={University}>University projects</li> 
                  <li className='liProjects2' onClick={Freelance}>Freelance project</li>
                </ul>
              )}
              </li>
            </div>
            <li><h3 className='lih3'><a href="/Antonio-Torralba-CV.pdf" download="Antonio-Torralba-CV.pdf">CV</a></h3></li>
            <li><h3 className='lih3' onClick={Knowledge}>Knowledge</h3></li>
            <li><h3 className='lih3' onClick={Contact}>Contact</h3></li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Welcome;
