import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homepage from './components/Homepage'
import Mainpage from './Components/Mainpage'
import Productpage from './components/Productpage'



const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage/>} />
        <Route path="/main" element={<Mainpage/>} />
        <Route path="/product" element={<Productpage/>} />



      </Routes>
      
      </BrowserRouter>
      


    </div>
  )
}

export default App