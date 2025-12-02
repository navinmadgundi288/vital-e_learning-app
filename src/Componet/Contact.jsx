import React, { useState } from 'react';
import './Contact.css';
import "./Popup/Font1.css";
import { FaLocationDot,  FaPhone } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleSubmit = () => {
    if (!validateEmail()) {
      setEmailError('Invalid email address');
      return;
    }

    // Perform actions on form submission
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Description:', description);

    // Clear the form after submission
    setName('');
    setEmail('');
    setDescription('');
    setEmailError('');
  };


  const validateEmail = () => {
    // Email validation using a regular expression
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  return (
    <>
      <div className="contact-us-container">
        <div className="contact-us-form-column">

          <div className="form-row">
            <h2>Get in Touch</h2>
          </div>

          <div className="form-row">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email ID"
              className={emailError ? 'invalid' : ''}
            />
            {emailError && <span className="error">{emailError}</span>}
          </div>

          <div className="form-row">
            <input
              type="number"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mobile Number"
            />
          </div>

          <div className="form-row">
            <button onClick={handleSubmit}>Submit</button>
          </div>

        </div>

        <div className="image-column">
          <img src={require('../img/contact.png')} alt="Contact Us" />
        </div>

      </div>


      <div className="address-container">

        <div className="address-image-column">
          <img src={require('../img/address.jpeg')} alt="Contact Us" />
        </div>

        <div className="address-form-column">

          <div className="address-form-row">
            <h2>Locate Me</h2>
          </div>

          <div className="address-form-row" >
            <span className="add_icon"><FaLocationDot className='FaLocationDot'/></span>
            <label>23 B Rangraj Nagar, Behind Market Yard, <br />Solapur</label>
          </div>

          <div className="address-form-row">
          <span><FaPhone className='FaPhone'/></span>
            <label>+91 9823942767 / +91 9371290093</label>
          </div>

          <div className="address-form-row">
          <span><MdOutlineMail className='MdOutlineMail'/></span>
            <label>infovitalcodetech@gmail.com</label>
          </div>


        </div>



      </div>

      <div className="map_container">
      <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.507195859286!2d73.85519627404464!3d18.46067127100344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2eaa50b010a4d%3A0x825a7eb297bf3ff2!2sAxis%20Bank%20Branch!5e0!3m2!1sen!2sin"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            width="100%"
            height="100%"
          ></iframe> 
      </div>
    </>
  );
}

export default Contact;
