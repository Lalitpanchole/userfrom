import React from 'react'
import Sign from './Compotents/Sign'
import Login from './Compotents/Login'
import {Route, Routes} from 'react-router-dom'
import Dashboard from './Compotents/Dashboard'
import Agend from './Compotents/Agend'
export default function App() {
  return (
    <div>
    <Routes>
      <Route path='/sign' element={<Sign/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='dashboard' element={<Dashboard/>}/>
      <Route path='/add-agent' element={<Agend/>}/>
 </Routes>

    </div>
  )
}
