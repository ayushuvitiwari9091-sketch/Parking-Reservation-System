import React from 'react'
import './Header.css';
import { FaSearch } from "react-icons/fa";


const Header = () => {
  return (
    <>
      <div>
        <img src="/home-img" alt="" className='home-img' />
        <div className="home-img-red-icon"></div>
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
          <div class="container-fluid">
            <img src="logo@2x.png" alt="" className='navbar-logo' />
            <a class="navbar-brand" href="#"></a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav" className='navbar-menu'>
              <ul class="navbar-nav">
                <li class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#" id='color-w'>ABOUT US</a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="#" id='color-w'>WORKING AT</a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="#" id='color-w'>SOLUTIONS</a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" aria-disabled="true" id='color-w'>HARDWARE</a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" aria-disabled="true" id='color-w'>SOFTWARE</a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" aria-disabled="true" id='color-w'>CONTACT</a>
                </li>
                <li class="nav-item">
                  <a id='color-w' class="nav-link" aria-disabled="true"><FaSearch /></a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <img src="home-car-img.png" alt="" className='home-car-img' />
      </div>



    </>
  )
}

export default Header