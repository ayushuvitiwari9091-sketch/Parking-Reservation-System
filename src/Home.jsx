import React from "react";
import { FaComment } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import Footer from './Components/Footer';
import './CSS/Home.css'
import Header from "./Components/Header";

const Home = () => {
  return (
    <>
    <Header/>
      <img src="/public/images/home-img.jpeg" alt="" className='home-img' />
      <div className="home-img-red-icon"></div>

      <img src="/public/images/home-car-img.png" alt="" className='home-car-img' />
      <div className="booking"> <h1>Booking</h1></div>

      <div className="convenience-Booking">
        <h2>The convenience of booking</h2>
        <p>Booking a parking space online: how easy is that? Your customers will warmly welcome this option. After all, they are always <br /> assured of a parking space. By optimally using the Internet as a new sales channel, we increase the service to your customer, <br /> but also your turnover. For example, you can connect yourself to a national reservation platform, making reservations more <br /> efficient, effective and public-friendly. You offer your parking spaces online, so you decide how many parking spaces and at <br /> what rate you make them available. Or you can opt for a personal parking webshop developed by IP Parking, one that <br /> seamlessly integrates with your corporate identity. Simple links to third-party online systems are also possible.</p>

        <button className='requsting-info-btn'> <FaComment /> Reqesting information</button>
      </div>

      <div className="Park-spot">
        <div className="home-img-left">
          <img src="/public/images/parkspot.jpg" alt="" />
        </div>


        <div className="home-img-right">
          <h2>Park spot</h2>
          <p>For bringing your parking facilities online, IP Parking has <br /> developed a fully web-based parking management system <br /> with a complete web shop for your sales channels. Through <br /> this system, visitors can easily reserve a parking space. <br /> Everything has been thought of, from discount code to smart <br /> cancellation process. Thanks to Park-spot, you do not need to <br /> make a substantial investment and are not tied to high <br /> commissions.</p>
          <button className='requsting-info-btn'> Learn More <FaArrowRight /> </button>
        </div>
      </div>

      <div className="Park-spot">

        <div className="home-img-right">
          <h2>OPEN YOUR FACILITY BROKERS</h2>
          <p>Often garages and/or lots have excess capacity or are only <br /> used during certain hours of the week and are unoccupied <br /> the rest of the time. Opening up your parking facility to brokers <br /> is an easy way to generate additional revenue. <br /> <br /> Through ParkBase, you are always in control of the amount of <br /> parking spaces, the rate, availability and which brokers you <br /> allow.</p>
          <button className='requsting-info-btn'><FaComment /> Information request </button>
        </div>


        <div className="home-img-left">
          <img src="/public/images/laptop.jpg" alt="" />
        </div>

      </div>

      <div className="Maximum-occupancy">
        <h2>Maximum occupancy</h2>
        <p>Did you know you can use the "brokers" listed below? They trade the remaining parking spaces that you don't get rid of yourself. <br /> This is how we work together towards maximum occupancy of your parking facilities.</p>
      </div>

      <div className="chaced">
        <div className="chaced-div">
          <img src="/public/images/cached.jpeg" alt="" />
          <p>ParkBee</p>
        </div>

        <div className="chaced-div">
          <img src="/public/images/cached (1).jpeg" alt="" />
          <p>My Way</p>
        </div>

        <div className="chaced-div">
          <img src="/public/images/cached (2).jpeg" alt="" />
          <p>Mobypark</p>
        </div>

        <div className="chaced-div">
          <img src="/public/images/cached (3).jpeg" alt="" />
          <p>Mobian</p>
        </div>

        <div className="chaced-div">
          <img src="/public/images/cached (4).jpeg" alt="" />
          <p>OPnGO</p>
        </div>
      </div>

      <div className="Park-spot">
        <div className="home-img-left">
          <img src="/public/images/holding ipad mobypark.jpg" alt="" />
        </div>


        <div className="home-img-right p-bottom">
          <h2>Booking Agent</h2>
          <p>The Booking Agent forms an independent layer between <br /> ParkBase and external reservation shops. ParkBase offers <br /> these web shops the opportunity to register reservations for <br /> visitors. With online payment, the financial settlement of the <br /> reservation takes place in the webshop. The calculation of the <br /> rate does take place in Booking Agent.</p>
          <button className='requsting-info-btn'> Learn More <FaArrowRight /> </button>
        </div>
      </div>

      <div className="Park-spot">

        <div className="home-img-right m-service-b">
          <h2>Booking Service</h2>
          <p>Reserve and pay for parking spaces in advance. Useful when <br /> you want to incorporate a reservation system into your own <br /> website, for example.</p>
          <button className='requsting-info-btn'>More API  <FaArrowRight /></button>
        </div>


        <div className="home-img-left">
          <img src="/public/images/laptop RAI Amsterdam.jpg" alt="" />
        </div>

      </div>

      <div className="Park-spot">
        <div className="home-img-left">
          <img src="/public/images/Holding Ipad firmbase def.jpg" alt="" />
        </div>


        <div className="home-img-right FirmBase-b ">
          <h2>FirmBase</h2>
          <p>Because the control software is Web-based, you can provide <br /> tenants with their own Web site. Through FirmBase, tenants <br /> can manage their own section of the parking facility. For <br /> example, they can create their own new subscribers and pre- <br /> register visitors so they can easily use the parking facility.</p>
          <button className='requsting-info-btn'> Learn More <FaArrowRight /> </button>
        </div>
      </div>

      <div className="Park-spot">

        <div className="home-img-right p-web-b">
          <h2>A customized ParkWebShop</h2>
          <p>The ParkWebShop is created in your layout so that it fits <br /> seamlessly with your corporate identity. The structure of the <br /> park webshop is fixed in 7 steps. <br /> <br /> The ParkWebshop is linked to ParkBase, allowing you to decide <br /> how many parking spaces and at what rate to make them <br /> available.</p>
          <button className='requsting-info-btn'> <FaComment />  Information request</button>
        </div>


        <div className="home-img-left">
          <img src="/public/images/laptop EHV airport.jpg" alt="" />
        </div>

      </div>

      <div className="Maximum-occupancy">
        <h2>References</h2>
        <p>The following clients are successfully using our digital solutions</p>
      </div>

      <div className="chaced">
        <div className="chaced-div">
          <img src="/public/images/cached (5).jpeg" alt="" />
        </div>

        <div className="chaced-div">
          <img src="/public/images/cached (6).jpeg" alt="" />
        </div>

        <div className="chaced-div">
          <img src="/public/images/cached (7).jpeg" alt="" />
        </div>

        <div className="chaced-div">
          <img src="/public/images/cached (8).jpeg" alt="" />
        </div>

        <div className="chaced-div">
          <img src="/public/images/cached (9).jpeg" alt="" />
        </div>
      </div>


      <Footer />



    </>
  )
}

export default Home