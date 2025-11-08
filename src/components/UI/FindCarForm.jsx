import React from 'react';
import '../../style/find-car-form.css';
import {Form, FormGroup} from 'reactstrap';
const FindCarForm = () => {
  return (
    <div>
        <Form className='form'>
          <div className="d-flex align-items-center justify-content-between flex-wrap">
              <FormGroup className='form-group'>
                <input type="text" placeholder='From Address'required />
              </FormGroup>
              <FormGroup className='form-group'>
                <input type="text" placeholder='To Address'required />
              </FormGroup>
              <FormGroup className='form-group'>
                <input type="date" placeholder='Journey Date'required />
              </FormGroup>
              <FormGroup className='form-group'>
                <input className='journey-time' type="time" placeholder='Journey Time'required />
              </FormGroup>
              <FormGroup className='select-group'>
                <select>
                  <option value="ac">AC Car</option>
                  <option value="non-ac">Non AC Car</option>
                </select>
              </FormGroup>
              <FormGroup>
                <button className="btn find-car-btn text-capitalize">find car</button>
              </FormGroup>
          </div>
        </Form>
    </div>
  )
}

export default FindCarForm
