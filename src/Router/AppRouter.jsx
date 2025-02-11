import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Knowledge from '../Components/Knowledge'
import Welcome from '../Components/Welcome'
import Contact from '../Components/Contact'
import Project from '../Components/Projects/Project'
import FreeProjects from '../Components/Projects/FreeProjects'
import UniProjects from '../Components/Projects/UniProjects'


const Router = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Welcome/>}/>
            <Route path='/knowledge' element={<Knowledge/>}/>
            <Route path='/contact' element={<Contact/>}/>
            <Route path='/projects' element={<Project/>}/>
            <Route path='/Freelance' element={<FreeProjects/>}/>
            <Route path='/university' element={<UniProjects/>}/>
        </Routes>
    </BrowserRouter>
  )
}

export default Router