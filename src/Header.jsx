import React from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import './Header.css'
import { NavLink } from 'react-router-dom';


function Header() {
    return (
        <div>
            <Navbar expand="lg" className=" navbtitle bg-body-dark  ">
                <Container fluid>
                    <Navbar.Brand className='navtitle text-white'>Learner's Hub</Navbar.Brand>
                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll">
                        <Nav
                            className="me-auto my-2 my-lg-0"
                            style={{ maxHeight: '100px', color: "black" }}
                            navbarScroll>
                            <NavLink to='/home' className="home  text-white ps-4 pe-5" target='_blank'>Home</NavLink>
                            <NavLink to='/program' className="program text-white pe-5 " target='_blank'>Program</NavLink>
                            <NavLink to='/resources' className="resources text-white pe-5 " target='_blank'>Resources</NavLink>
                            <NavLink to='/about' className="about text-white pe-5" target='_blank'>About</NavLink>
                            <NavLink to='/contact' className="contact text-white pe-5" target='_blank'>Contact</NavLink>
                        </Nav>
                        <div className="d-flex gap-4">
                            <Button variant="" size="lg"><NavLink to='/sign' className="contact text-white pe-2 me-2" target='_blank'>Sign In</NavLink>
                               </Button>
                        </div>
                        <div className="d-flex gap-3 mb-2">
                            <Button variant="" size="lg"><NavLink to='/get' className="contact text-white pe-1" target='_blank'>GET STARTED</NavLink>
                            </Button>
                            </div>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

        </div>
    )
}

export default Header
