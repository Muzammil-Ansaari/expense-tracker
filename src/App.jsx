import React from 'react'
import Index from './pages/Index'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Notfound from './pages/Notfound'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Index />} />
      <Route path='*' element={<Notfound />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App