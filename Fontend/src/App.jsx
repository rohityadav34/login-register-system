import React from 'react'
import { Routes, Route } from "react-router-dom";
import Login from './components/Login'
import Singup from './components/Singup'
import Home from './components/Home'

const App = () => {
  return (
   <>
  <Routes>
     <Route path='/login' element={<Login />}></Route>
     <Route path='/singup' element={<Singup />}></Route>
     <Route path='/home' element={<Home />}></Route>
  </Routes>
   </>
  )
}

export default App