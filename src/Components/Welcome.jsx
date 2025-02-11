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

  const GitHub =()=>{
    setIsProjectsVisible(!isProjectsVisible);
  }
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
            <li><h3 className='lih3' onClick={GitHub}>Projects</h3>
             {isProjectsVisible &&
              (<ul className='ulProjects'>
                <li className='liProjects'onClick={University}>University projects</li>
                <li className='liProjects2' onClick={Freelance}>Freelance project</li>
            </ul>)
            }</li>
            <li><h3 className='lih3' onClick={Knowledge}>Knowledge</h3></li>
            <li><h3 className='lih3'><a href="/Antonio-Torralba-CV.pdf" download="Antonio-Torralba-CV.pdf">CV</a></h3></li>
            <li><h3 className='lih3' onClick={Contact}>Contact</h3></li>
          </ul>
        </div>
      </div>
      <h3 className='PopUp' onClick={toggleInfo}>
        My Info {isInfoVisible ? <GoChevronRight /> : <GoChevronDown /> }
      </h3>
      {isInfoVisible && (
        <div className='centerContainer'>
          <div className='columnContainer'>
              <h3 className='MyInfo'>
                Hello! My name is Antonio Torralba, a passionate software developer from Rosario, Argentina. I'm looking forward to contributing my skills to innovative projects.
              </h3>
            <p>Background:</p>
            <h3 className='Background'>
            I have a Technical Degree in Programming at the National technological University (UTN). I'm only 20 years old and have already gained valuable experience and insight into the world of software development. 
            </h3>
          </div>
        </div>
      )}
    </>
  );
}

export default Welcome;
