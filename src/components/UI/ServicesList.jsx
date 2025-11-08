import React from 'react';
import '../../style/services.css';
import { Col } from 'reactstrap';
import serviceData from '../../assets/data/serviceData';


const ServicesList = () => {
  return (
    <>
    {  
        serviceData.map((item,id)=>(
            <ServiceItem key={id} item={item}/>
        ))
    }
    </>
  )
}

const ServiceItem =({item})=>(
    <Col lg='4' md='4' sm='6' className='mb-3'>
        <div className="service-item">
            <span className='mb-3 d-inline-block'>
                <i className={item.icon}/>
            </span>
            <h4>{item.title}</h4>
            <p className='section-description'>{item.desc}</p>
        </div>
    </Col>
)

export default ServicesList
