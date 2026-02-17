import React from 'react'
import Home from './Pages/Home'
import Account from './Pages/Account'
import Cards from './Pages/Cards'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/account" element={<Account />} />
         <Route path="/cards" element={<Cards />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App