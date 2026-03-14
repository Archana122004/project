import React, { useEffect } from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import { Link } from "react-router-dom";
import Header from './Header';
import pic from '../images/hero-1.png'
import './Home.css'
import profile from '../images/profile.jpg'
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import computer from '../images/computer.jpg'
import progress from '../images/progress.jpg'
import fiveimg from '../images/fiveimg.png'
import siximg from '../images/siximg.png'
import seavenimg from '../images/seavenimg.png'
import eightimg from '../images/eightimg.png'
import Final from './Final';

function Home() {
  return (
    <div >
      <Header />
      < div className='first'>
        <Container>
          <Row>
            <Col><h1 className='content'> Welcome to learn hub<br></br>Empowering Every<br></br>Child's Learning</h1><br>
            </br><p> one-stop platform connecting parents, educators, and therapists to support children with learning disabilities through personalized learning plans, activity tracking, and seamless collaboration.</p>

            </Col>
            <Col className='image-hover'>          
            <img src={pic} className='img'></img>
            </Col>
          </Row>
        </Container>
      </div><br></br><br></br><br></br><br></br><br></br>
      <div className='nxtcon'>
        <h1 className='texton'>How it Works</h1>
        <p className='paraon'>Find the perfect learning in just a few steps</p>
      </div>
      <Container className="mt-5 ps-5">
        <Row>

          <Col md={4}>
            <Card className="card-hover">
              <Card.Img variant="top" src={profile} style={{ width: "200px", height: "150px" }} />
              <Card.Body>
                <Card.Title>Build Profiles</Card.Title>
                <Card.Text>
                  Parents add child details; educators & <br /> therapists set expertise.</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="card-hover">
              <Card.Img variant="top" style={{ width: "200px", height: "150px" }} src={computer} />
              <Card.Body>
                <Card.Title>Start Learning
                </Card.Title>
                <Card.Text>Access personalized plans, track progress,<br />
                  and collaborate.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="card-hover">
              <Card.Img variant="top" style={{ width: "200px", height: "150px" }} src={progress} />
              <Card.Body>
                <Card.Title>Monitor & Improve</Card.Title>
                <Card.Text> Receive insights, expert advice, and <br />
                  ongoing support.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>
      <br>
      </br>
      <br></br>
      <br></br>


      <div className='fourkey'>
        <h3 className='fourpt'>Key Features</h3>
        <p>An AI-powered platform that personalizes learning and tracks progress</p>
        <Container className='textfive'>
          <Row>
            <Col><b><h5>Personalized Learning Plans</h5></b><br></br>AI-driven learning paths tailored to each child's unique needs. Educators and<br></br> therapists create customized activities that support development and track <br></br>progress over time.
            </Col>
            <Col>
              <img src={fiveimg} className="five-hover"></img></Col>
          </Row>
        </Container>


        <Container className='textsix'>
          <Row>
            <Col>
              <img src={siximg} className='siximg'></img></Col>
            <Col><b><h5>Real-Time Progress Tracking
            </h5></b><br></br>Monitor learning milestones with interactive reports and visual analytics. Parents, educators, and therapists can access detailed insights to understand a child's growth and areas that need focus.

            </Col>
          </Row>
        </Container>


        <Container className='textseaven'>
          <Row>
            <Col><b><h5>Seamless Communication & Collaboration
            </h5></b><br></br>A built-in messaging system allows parents, educators, and therapists to stay connected, share updates, and provide expert recommendations—all in one place.
            </Col>
            <Col>
              <img src={seavenimg} className='imgseaven'></img></Col>
          </Row>
        </Container>


        <Container className='texteight'>
          <Row>
            <Col>
              <img src={eightimg} className='eightimg'></img></Col>
            <Col><b><h5>Expert-Guided Support & Resources
            </h5></b><br></br>Access a curated library of expert-approved activities, therapy exercises, and learning tools. Get real-time assistance from specialists to ensure every child gets the right support.
            </Col>
          </Row>
        </Container>
      </div>
      <br></br><br></br><br></br><br></br>
      <div className='ninesec'>
        <h2 className='ninetitle'> <b>Join Us Today!</b></h2><br></br>
        <h5>Create an account and be a part of a collaborative learning experience that<br></br>makes a difference.</h5><br></br>
      <button className='registbut'>Register Now</button>
      </div>
      <Final/>
    </div>
  )
}

export default Home
