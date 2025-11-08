

import React from 'react'
import { Container,Row,Col,ListGroup,ListGroupItem } from 'reactstrap'
import { Link } from 'react-router-dom'
import '../../style/footer.css'

const quickLinks = [
  {
    path: "/about",
    display: "About",
  },

  {
    path: "#",
    display: "Privacy Policy",
  },

  {
    path: "/cars",
    display: "Car Listing",
  },
  {
    path: "/blogs",
    display: "Blog",
  },

  {
    path: "/contact",
    display: "Contact",
  },
];

const Footer = () => {
  const date= new Date()
  const year = date.getFullYear()
  return (
    <footer className='footer'>
      <Container>
        <Row>
          <Col lg='4' md='4' sm='12'>
              <div className="logo footer-logo">
                <h4>
                  <Link to='/home' className='d-flex align-items-center gap-2'>
                      <i class="ri-car-line"></i>
                      <span>Rent Car <br/>Service</span>
                  </Link>
                </h4>
              </div>
              <p className='footer-logo-content'>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo aspernatur consequuntur qui non ea ex vero alias maiores exercitationem eius?
              </p>
          </Col>
            <Col lg="2" md="4" sm="6">
              <div className="mb-4">
                <h5 className="footer-link-title">Quick Links</h5>
                <ListGroup>
                  {quickLinks.map((item, index) => (
                    <ListGroupItem key={index} className="p-0 mt-3 quick-link border-0">
                      <Link to={item.path}>{item.display}</Link>
                    </ListGroupItem>
                  ))}
                </ListGroup>
              </div>
            </Col>
            <Col lg='3' md='4' sm='6'>
                  <div>
                    <h5 className='footer-link-title mb-4'>Head Office</h5>
                    <p className='office-info'>Zindabazar, Sylhet, Bangladesh</p>
                    <p className='office-info'>Phone: +0435389884</p>
                    <p className='office-info'>Email: joytalukdersj@gmail.com</p>
                    <p className='office-info'>Office Time:10am-7pm</p>
                  </div>
            </Col>
                <Col lg='3' md='4'>
                  <div className='mb-4'>
                      <h5 className='footer-link-title'>Newsletter</h5>
                      <p className="section-description">Subscribe our newsletter</p>
                  </div>
                  <div className="newsletter d-flex align-items-center justify-content-between ">
                      <input type="email" placeholder='Email' />
                      <span><i class="ri-send-plane-line"></i></span>
                  </div>
                </Col>
                <Col lg='12'>
                  <div className="footer-bottom">
                    <p className="section-description d-flex align-items-center justify-content-center gap-1 pt-4">
                    <p class="ri-copyright-line"></p>Copyright {year}, Developed by jay kumar.2025 All Rights Reserved.
                    </p>
                  </div>
                </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
