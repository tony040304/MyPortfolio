import React from 'react'
import NavBar2 from './NavBar2'
import Canchitasgol from './Img/Canchitasgol.png'
import '../Style/Proyects.css'
import FullStackAccordion from './ProjectsAccordions/FullStackAccordion'
import FrontEndAccordion from './ProjectsAccordions/FrontEndAccordion'
import BackEndAccordion from './ProjectsAccordions/BackEndAccordion'
import FreeLancerAccordion from './ProjectsAccordions/FreeLancerAccordion'

const Proyects = () => {
  return (
    <div>
        <NavBar2/>
            <h2 className='Title'>University projects</h2>
        <div className='containerDad'>
            <div className='card-container'>
                        <FullStackAccordion/>
            </div>
                <div className='card-container'>
                        <FrontEndAccordion/>
                </div>
                <div className='card-container'>
                        <BackEndAccordion/> 
                </div>
        </div>
        <h2 className='Title2'>Freelance project</h2>
        <div className='containerDad2'>
            <div className='card-container2'>
                        <FreeLancerAccordion/>
            </div>
        </div>
    </div>
  )
}

export default Proyects