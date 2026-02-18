import React from 'react'
import Home from './home'
import Hocks from './hocks'
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';

const App = () => {
  const name = "Vijay";
  return (
    <div>
      <BrowserRouter>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/hocks">Hocks</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home fullname={name} />} />
        <Route path="/hocks" element={<Hocks />} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
