import React, { useEffect, useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'
import { FaHome } from "react-icons/fa";
import { FaRegUserCircle } from "react-icons/fa";
import { FaRegNewspaper } from "react-icons/fa";
import { GrGallery } from "react-icons/gr";
import { IoIosContact } from "react-icons/io";
import { RiLoginBoxFill } from "react-icons/ri";

const Navbar = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null)
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('userInfo'));
    setUserInfo(userData)

  }, [])

  const logOut = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');


  }
  if (userInfo?.userType == "user") {
    return (
      <>
        <nav className="nav navbar-expand-lg navbar-light bg-light">
          <div className="container-fluid">

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
            
              <ul className="nav justify-content-center">
                <li className="nav-item">
                  <Link className="nav-link  text-mycolor fs-6" aria-current="page" to="/user-profile">
                    <b>profile</b>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/user-addnews">
                    <b>post</b>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/user-list">
                    <b>Your news</b>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/user-alllist">
                    <b>All news</b>
                  </Link>
                </li>
                <li className="nav-item" onClick={logOut}>
                  <Link className="nav-link text-mycolor fs-6">
                   <b> logout</b>
                  </Link>
                </li>

              </ul>

            </div>
          
        </nav>
      </>)
  }
  else if (userInfo?.userType == "admin") {
    return (
      <>
        <nav className="nav navbar-expand-lg navbar-light bg-light">
          <div className="container-fluid">

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            
              <ul className="nav justify-content-center">
                <li className="nav-item">
                  <Link className="nav-link  text-mycolor fs-6" aria-current="page" to="/admin-profile">
                    <b>profile</b>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/admin-newslist">
                   <b> News</b>
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/admin-contactus">
                    <b>Contactus</b>
                  </Link>
                </li>
                <li className="nav-item" onClick={logOut}>
                  <Link className="nav-link text-mycolor fs-6">
                   <b> logout</b>
                  </Link>
                </li>

              </ul>

            </div>
          
        </nav>


      </>)
  }
  else {
    return (
      <>
        <nav className="nav navbar-expand-lg navbar-light bg-light shadow-lg">
          <div className="container-fluid">

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="nav-toggler-icon" />
            </button>
           
              <ul className="nav justify-content-center ">
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6 " aria-current="page" to="/">
                   <b><FaHome /> Home</b>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/about">
                    <b><FaRegUserCircle /> About</b>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/news">
                    <b><FaRegNewspaper /> News</b>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/gallery">
                   <b><GrGallery /> Gallery</b>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/contact">
                    <b><IoIosContact />Contact</b>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/registration">
                    <b>Register</b>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-mycolor fs-6" to="/login">
                    <b><RiLoginBoxFill />Login</b>
                  </Link>
                </li>
              </ul>

            </div>
          
        </nav>
      </>)
  }


}
export default Navbar