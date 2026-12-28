import React from 'react'
import Useref from './Hooks/Useref'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import UseState from './Hooks/UseState'
import Useefct from './Hooks/Useefct'

const ServiceRouter = () => {
  return (
    <div className=''>
        <Router>
         <Routes>
            <Route path='useref/' element={<Useref/>}/>
            <Route path ='usestate' element ={<UseState/>}/>
            <Route path="useefct" element={<Useefct/>}/>
         </Routes>
       </Router>

    </div>
  )
}

export default ServiceRouter