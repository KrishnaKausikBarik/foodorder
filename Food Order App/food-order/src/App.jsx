import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/favicon.png'
import './App.css'
import React from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  )
}

export default App

