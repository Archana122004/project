import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import pic from '../images/hero-1.png'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About';
import Contact from './Contact';
import Resources from './Resources';
import Program from './Program';
import Sign from './Sign';
import Get from './Get';
import Final from './Final';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/program" element={<Program />} />
            <Route path='/sign' element={<Sign/>} />
            <Route path='/get' element={<Get/>} />
            <Route path='/get' element={<Final/>} />



          </Routes>

        </BrowserRouter>
      </div>
    </>
  )
}

export default App
