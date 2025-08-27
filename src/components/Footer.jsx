import React from 'react'
import { MdMarkEmailUnread } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { RiFacebookCircleLine } from "react-icons/ri";
import { BsInstagram } from "react-icons/bs";


function Footer() {
  return (
    <div style={{ height: "400px", backgroundColor: "#1976d2" }} className='text-center d-flex justify-content-center align-items-center  text-light'>
         <div className='text-center'>
        <h2 >Contact Us</h2>
        <h4><MdMarkEmailUnread /> Resume@gmail.com</h4>
        <h4><FaPhoneAlt />9870564321</h4>
        <h3>Connect With Us </h3>
        <div className='d-flex justify-content-evenly fs-4 mt-3'>
          <FaWhatsapp className='me-2'/> 
          <RiFacebookCircleLine className='me-2' /> 
          <BsInstagram /> 
          </div>
          
          
          <h5 className='mt-3'>Made with ❤️ to get you hired</h5>
        </div>
        </div>
        
        

  
  )
}

export default Footer