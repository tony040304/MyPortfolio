import React, {useState} from 'react';
import '../Style/Welcome.css'
import { DiAtom } from "react-icons/di";
import { GoChevronRight, GoChevronDown } from "react-icons/go";
import { useNavigate } from 'react-router-dom';
import NavBar from './NavBar';

const Welcome = () => {
  const navigate = useNavigate('')
  const [isInfoVisible, setIsInfoVisible] = useState(false);

  const toggleInfo = () => {
    setIsInfoVisible(!isInfoVisible);
  };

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
      <div >
      <h3 className='PopUp' onClick={toggleInfo}>
        My Info {isInfoVisible ? <GoChevronDown /> : <GoChevronRight />}
      </h3>
      {isInfoVisible && (
        <div className='columnContainer'>
          <h3 className='MyInfo'>
            Hello! My name is Antonio Torralba, a passionate software developer from Rosario, Argentina. I'm looking forward to contributing my skills to innovative projects. Let me tell you a little more about me:
          </h3>
          <p>Background:</p>
          <h3 className='Background'>
          I am currently pursuing a Technical Degree in Programming at the National technological University (UTN). I'm only 20 years old and have already gained valuable experience and insight into the world of software development. 
          </h3>
          <p>Some skills:</p>
          <ul>
            <li class="item-container">
                <span class='skills'>Teamwork:</span> 
                <h3 class='MySkills'>The team is the most important thing in software development, so is very important to accept councils and be collaborator</h3>
            </li>
            <li class="item-container">
                <span className='skills'>Discipline:</span>
                <h3 className='MySkills'>Consistency and discipline define my work ethic. I believe continuous progress, even if it's small steps, leads to great success.</h3>
            </li>
            <li class="item-container">
                <span className='skills'>Dealing with Pressure:</span>
                <h3 className='MySkills'>Tight deadlines and high-pressure situations are part of the software development environment. When I face challenges, I see them as opportunities to grow.</h3>
            </li>
          </ul>
        </div>
      )}
     </div>
    </>
  );
}

export default Welcome;
