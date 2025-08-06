import React from 'react'
import { IoTimeOutline } from "react-icons/io5";
import { FaGooglePlay } from "react-icons/fa";
import { AiOutlineApple } from "react-icons/ai";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaGooglePlusG } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";
const Footer = () => {
  return (
    <>
      <div className=' row py-2 '>
        {/* <p className='fs-3 text-center'> <b className='text-mycolor'>Footer</b></p> */}


        <div className="row shadow-lg bg-dark  footer">
          <div className="col-sm-4 text-center  pt-4 ">
            <h4 className="fs-1 text-light">Bhaskar</h4>
            <h4 className='text-danger fs-1 pb-2'>Times<IoTimeOutline /></h4>
            <h4 className='fs-4 text-light pb-2'><FaGooglePlay /> GOOGLE PLAY</h4>
            <h4 className='fs-3 text-light'><AiOutlineApple />APP STORE</h4>
          </div>
          <div className="col-sm-4 text-center text-light  pt-4 ">
            <p className='fs-6 pb-3 text-start'> Lorem ipsum dolor sit  bdjshbdxja gdxahusxia djsndkswdhsbdjsw dhgbjswhdxjaq bjshdajksxnha dnckdjk cfkshdncksz kdnckszamet consectetur adipisicing elit.    temporibus aut consequatur deserunt quo dolor, asperiores minima!</p>
            <p><b className='p-2 fs-3'><FaFacebookF /></b><b className='p-2 fs-3'><FaTwitter /></b><b className='p-2 fs-3'><FaGooglePlusG /></b><b className='p-2 fs-3'><FaPinterestP />
            </b><b className='p-2 fs-3'><FaInstagram /></b></p>

          </div>
          <div className="col-sm-4 text-center  pt-4 ps-5">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.161301648797!2d80.96384467522381!3d26.89837547665573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39995785d5f7f1a5%3A0xffa47f1efe103f0d!2sTechpile%20Technology%20Private%20Limited!5e0!3m2!1sen!2sin!4v1753935317824!5m2!1sen!2sin"
              className='img-fluid map-height '
             
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />


          </div>
        </div>
      </div>












    </>
  )
}


export default Footer