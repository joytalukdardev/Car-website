import React from 'react';
import { Container, Row, Col } from 'reactstrap';
import '../../style/about.css';
import AboutImg from '../../assets/all-images/cars-img/bmw-offer.png'
const About = () => {
  return (
    <section className='about-section'>
        <Container>
            <Row>
                <Col lg='6' md='6'>
                    <div className="about-section-content">
                        <h4 className="section-subtitle text-capitalize">about us</h4>
                        <h2 className="section-title">welcome to car rent service</h2>
                        <p className="section-description">Lorem ipsum dolor sit amet consectetur adipisicing elit. In dignissimos veritatis, illum cum expedita quasi iure beatae. Fugit autem quasi architecto in cum esse, ut perspiciatis aspernatur, consectetur veritatis eaque magnam ad! Quasi vero quibusdam tempore corrupti praesentium, similique harum.</p>
                        <div className="about-section-item d-flex align-items-center">
                            <p className="section-description d-flex align-items-center gap-2">
                            <i class="ri-checkbox-circle-line"></i>Lorem ipsum dolor sit.
                            </p>
                            <p className="section-description d-flex align-items-center gap-2">
                            <i class="ri-checkbox-circle-line"></i>Lorem ipsum dolor sit.
                            </p>
                        </div>
                        <div className="about-section-item d-flex align-items-center">
                            <p className="section-description d-flex align-items-center gap-2">
                            <i class="ri-checkbox-circle-line"></i>Lorem ipsum dolor sit.
                            </p>
                            <p className="section-description d-flex align-items-center gap-2">
                            <i class="ri-checkbox-circle-line"></i>Lorem ipsum dolor sit.
                            </p>
                        </div>
                    </div>
                </Col>
                <Col lg='6' mb='6'>
                    <div className="about-img">
                        <img src={AboutImg} alt=""  className='w-100'/>
                    </div>
                </Col>
            </Row>
        </Container>
    </section>
  )
}

export default About
