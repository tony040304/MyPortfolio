import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Knowledge from '../Components/Knowledge'
import Welcome from '../Components/Welcome'


const Router = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Welcome/>}/>
            <Route path='/knowledge' element={<Knowledge/>}/>
        </Routes>
    </BrowserRouter>
  )
}

export default Router