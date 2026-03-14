import React from 'react'
import Header from './Header'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Final from './Final';

function Contact() {
  return (
    <div>
      <Header/>
      <h1 style={{textAlign:"center",padding:"4% 0% 0% 0%"}}>CONTACT US</h1>
      <hr></hr>
      <h4 style={{textAlign:"center",color:"blue"}}>We're Here to help!</h4><br></br>
      <p style={{textAlign:"center"}}> We'd love to hear from you! Whether it's a query, feedback, or assistance, feel free to connect with us anytime.<br></br> Our team is here to assist you every step of the way. Reach out and let us help you!</p>
       <Container>
         <Row>
        <Col>
        
        </Col>
        <Col></Col>
        <Col></Col>
      </Row>
       </Container>
       <Final/>
    </div>
  )
}

export default Contact
