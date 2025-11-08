import React from 'react';
import '../../style/Become-driver-section.css';
import { Container, Row, Col } from 'reactstrap';
import driverImg from '../../assets/all-images/toyota-offer-2.png'
const BecomeDriverSection = () => {
  return (
    <section className='become-driver'>
        <Container>
           <Row>
           <Col lg='6' md='6' sm='12' className='become-driver-img'>
                 <img src={driverImg} alt="" className='w-100' />
            </Col> 
            <Col lg='6' md='6' sm='12'>
                <h2 className="section-title become-driver-title text-capitalize">
                    do you want to eran us? so don't be late
                </h2>
                <button className='btn become-driver-btn mt-4 text-capitalize'>
                    become a driver
                </button>
            </Col>
           </Row>
        </Container>
    </section>
  )
}

export default BecomeDriverSection
