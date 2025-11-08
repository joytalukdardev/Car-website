import React from 'react';
import HeroSlider from '../components/UI/HeroSlider';
import Helmet from '../components/Helmet/Helmet';
import { Container, Row, Col } from 'reactstrap';
import FindCarForm from '../components/UI/FindCarForm';
import About from '../components/UI/About';
import ServicesList from '../components/UI/ServicesList';
import carData from '../assets/data/carData';
import CarItem from '../components/UI/CarItem';
import BecomeDriverSection from '../components/UI/BecomeDriverSection';
import Testimonials from '../components/UI/Testimonials';
import BlogList from '../components/UI/BlogList';
const Home = () => {
  return( <Helmet title='Home'>
    {/* Hero Section */}
        <section className="p-0 hero-slider-section">
          <HeroSlider/>
          <div className="hero-form">
              <Container>
                <Row className="form-row">
                  <Col lg='4' md='4'>
                    <div className="find-cars-left">
                      <h2 className='text-capitalize'>find your best car here</h2>
                    </div>
                  </Col>
                  <Col lg='8' md='8' sm='12'>
                      <FindCarForm/>
                  </Col>
                </Row>
              </Container>
          </div>
        </section>
        {/* About Section  */}
          <About/>
         {/* Services Section */}

         <section>
          <Container>
            <Row>
              <Col lg='12' className='mb-5 text-center'>
                  <h4 className="section-subtitle">See Our</h4>
                  <h2 className="section-title">Popular Services</h2>
              </Col>
                <ServicesList/>
            </Row>
          </Container>
         </section>
          {/* Car Items Section  */}
         <section>
          <Container>
              <Row>
                <Col lg='12' className='text-center mb-5'>
                  <h6 className="section-subtitle">Come With</h6>
                  <h2 className="section-title">Hot Offers</h2>
                </Col>
                {
                  carData.slice(0, 6).map((item)=>(
                    <CarItem item={item} key={item.id}/>
                  ))
                }
              </Row>
            </Container>
         </section>
         {/* Become & Driver Section  */}
                <BecomeDriverSection/>
                {/* Testimonials Section */}
                <section>
                  <Container>
                    <Row>
                      <Col lg='12' className='mb-4 text-center'>
                        <h6 className="section-subtitle text-capitalize">our clients says</h6>
                        <h2 className="section-title text-capitalize">testimonials</h2>
                      </Col>
                      <Testimonials/>
                    </Row>
                  </Container>
                </section>
                {/* Blog List Section */}
                <section>
                  <Container>
                    <Row>
                      <Col lg='12' className='mb-4 text-center'>
                        <h6 className="section-subtitle text-capitalize">explore our blogs</h6>
                        <h2 className="section-title text-capitalize">latest blogs</h2>
                      </Col>
                      <BlogList/>
                    </Row>
                  </Container>
                </section>
     </Helmet>
  )
}

export default Home
