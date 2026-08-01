import React from 'react'
import Header from "./Components/Header";
import Home from './Home'
import { BrowserRouter as Router , Routes,Route } from 'react-router-dom';
import About from './About';
import Working from './Working';
import Solutions from './Solutions'
const App = () => {
  return (
    <>
    <Router> 
      <Routes>
        <Route  path='/' element= {<Home/>} />
        <Route  path='/about' element= {<About/>} />
        <Route  path='/Working' element= {<Working/>} />
        <Route  path='/Solutions' element= {<Solutions/>} />
      </Routes>
    </Router>
    </>
  )
}

export default App