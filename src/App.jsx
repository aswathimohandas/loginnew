import { useState } from 'react'
import './bootstrap.min.css'
import Authentication from './pages/Authentication'
import { Routes,Route } from 'react-router-dom'
import SignIn from './pages/SignIn'

import './App.css'

function App() {
  

  return (
    <>
       <Routes>
        <Route path="/" element={<Authentication />} />
        <Route path="/signin" element={<SignIn />} />
      </Routes>
    </>
  )
}

export default App
