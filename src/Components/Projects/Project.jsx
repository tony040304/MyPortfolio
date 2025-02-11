import React, {useState} from 'react'
import NavBar2 from '../NavBar2'
import '../../Style/Projects.css'
import UniProjects from './UniProjects'
import FreeProjects from './FreeProjects'

const Projects = () => {
const [isUniVisible, setIsUniVisible] = useState(false);
const [isFreeVisible, setIsFreeVisible] = useState(false);

const toggleUni = () => {
  setIsUniVisible(!isUniVisible);
  setIsFreeVisible(false);
}

const toggleFree = () => {
  setIsFreeVisible(!isFreeVisible);
  setIsUniVisible(false);
}

  return (
    <div>
        <NavBar2/>
        <div className='Container'>
          <div className='h2Container'>
            <h2 className='Title' onClick={toggleUni}>University projects</h2>
          </div>
          { isUniVisible && (<UniProjects/>)}
          <div className='h2Container'>
            <h2 className='Title2' onClick={toggleFree}>Freelance project</h2>
          </div>
          { isFreeVisible && (<FreeProjects/>)}
        </div>
    </div>
  )
}

export default Projects