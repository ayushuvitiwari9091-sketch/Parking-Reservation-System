import React from 'react'
import './CSS/About.css'
import Header from './Components/Header'
import Footer from './Components/Footer'

const About = () => {
  return (
    <>
    <Header />
    <img src="/public/images/cached (19).jpeg" alt="" className='About-home-img' />
    <div className="about-text">
      <div>About Us</div>
    </div>

    <div className="about-hero">

        <div className="about-left">
            <div className="about-left-div">Projects</div>
            <div className="about-left-div">News</div>
            <div className="about-left-div">Segments</div>
            <div className="about-left-div">Videos</div>
            <div className="about-left-div">Client stories</div>
            <div className="about-left-div">CSR</div>
            <div className="about-left-div">Certifications</div>
            <div className="about-left-div border-bottom">GDPR/AVG</div>
        </div>


        <div className="about-right">
            The parking industry is in a state of flux. Innovative and smart solutions are constantly <br /> offering new opportunities and revenue models. For you as a commercial or public <br /> provider of parking spaces, it is important to keep up with these developments as quickly <br /> as possible. We are uniquely positioned to help you do just that. In 20 years, IP Parking has <br /> developed into the most successful parking professional on the Dutch market. That <br />success can be partly explained by our pioneering spirit and our desire to continuously <br />stay ahead of new developments and solutions. For example, we were the first to <br /> introduce a web-based Parking Management System (PMS), license plate recognition as <br /> ID when parking and loyalty linked to parking. Also, to this day, we are the only company in <br /> our country that can admit call parkers in the parking garage.

            <h2>Unburdening parking providers</h2>

            <p>From our offices in Deurne and Zaandam, we implement all aspects related to parking <br /> systems. We do this using state-of-the-art hardware, high-quality in-house developed <br /> software and a team of passionate, skilled professionals. People for whom finding <br />solutions and internet applications runs through their veins and who have only one goal: <br /> to relieve you of all your worries when managing your PMS.</p>

            <h2>The mission of IP Parking</h2>

            <span>Our world is increasingly a digital world. Huge developments are taking place in Internet <br /> and mobility services. Even the parking of the future will be digital and Web-based. The <br /> problem is that many parking providers are not adequately prepared for these <br /> developments and are therefore in danger of missing the boat. If they want to remain a <br /> significant player within the sector, they will have to continue to develop, seek links with <br /> third parties and respond to technological innovations in a timely manner. We see it as <br /> our task to help them do this.</span>

        </div>
    </div>

    <Footer/>
    </>
  )
}

export default About