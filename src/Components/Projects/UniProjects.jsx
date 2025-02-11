import React from 'react'
import FullStackAccordion from './ProjectsAccordions/FullStackAccordion'
import FrontEndAccordion from './ProjectsAccordions/FrontEndAccordion'
import BackEndAccordion from './ProjectsAccordions/BackEndAccordion'

const UniProjects = () => {
  return (
    <div>
        
        <div className='containerDad'>
            <div className='card-container'>
                        <FullStackAccordion/>
                        <FrontEndAccordion/>
                        <BackEndAccordion/> 
                </div>
        </div>
    </div>
  )
}

export default UniProjects