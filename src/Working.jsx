import React from 'react'
import Footer from './Components/Footer'
import { FaArrowRight } from "react-icons/fa";
import './CSS/Working.css'
import Header from './Components/Header'

const Working = () => {
  return (
    <>
      <Header />
      <img src="/public/images/cached (18).jpeg" alt="" className='working-home-img' />

      <div className="working-hero-home">

        <div className="working-to-work">
          What is it like to work at IP Parking?
        </div>

        <div className="working-hero-text">

          <p>Working at IP Parking means being part of a fast-growing, international family-owned company with <br /> over 150 employees worldwide. With full-fledged offices in the Netherlands, North America, Belgium, <br /> and two R&D offices in the Netherlands and Portugal, we focus on shaping the future of parking and <br /> mobility. <br />
            Our mission is clear: we believe that people will always be on the move, now and in the future. That's <br /> why we develop innovative parking solutions. We pride ourselves on our digital mindset and strive for <br /> sustainability and technological progress. As an employee at IP Parking, you will actively contribute <br /> to this goal and work with colleagues to make a lasting impact.</p>

          <h2>Connection</h2>

          <p>With us, connectedness is key. We are committed to each other and find it important to work <br /> together in a personal way. We invest in long-term relationships and give everyone room to grow, <br /> both professionally and personally. There is plenty of room for honesty, feedback and sharing diverse <br /> ideas. We celebrate successes together, and trust is the foundation of everything we do.</p>

          <h2>Decisiveness</h2>

          <p>In addition, we are decisive and encourage entrepreneurship. At IP Parking, you get the freedom and <br /> responsibility to do your job your way and decisions are made based on results rather than rules. We <br /> don't wait, but seize opportunities when they arise. We see mistakes as valuable learning moments <br /> and we keep going until we find the best solution together.</p>

          <h2>Innovation</h2>

          <p>Innovation is in our DNA. We embrace change and encourage out-of-the-box thinking. Whether it's <br /> improving our products or discovering new ways to serve our customers even better, we are always <br /> open to new ideas. This makes IP Parking a dynamic and challenging place to work where your <br /> creativity and problem-solving skills are fully appreciated. <br /> <br /> <br /> Getting excited? Check out our vacancies!</p>

          <button className='Vacancies-btn'>Vacancies {"\u00A0"} <FaArrowRight /></button>

        </div>

        <div className="cards">


          <div className="card-img">

            <img src="/public/images/cached (16).jpeg" alt="" />

          </div>


          <div className="cart-text">

            <h2>Erik, Hardware Designer</h2>

            <p>"I have not regretted this for a moment; challenging work with a pleasant working atmosphere, nice colleagues and there are nice Friday afternoon drinks and staff outings." Read Erik's story.</p>

            <a href="#" className='readmore-btn'>Read more  <FaArrowRight /> </a>

          </div>

        </div>

        <div className="cards">


          <div className="card-img">

            <img src="/public/images/C.jpeg" alt="" />

          </div>


          <div className="cart-text">

            <h2>Roxanne, Manager of Service</h2>

            <p>"I have not regretted this for a moment; challenging work with a pleasant working atmosphere, nice colleagues and there are nice Friday afternoon drinks and staff outings." Read Erik's story.</p>

            <a href="#" className='readmore-btn'>Read more  <FaArrowRight /> </a>

          </div>

        </div>


        <div className="cards">


          <div className="card-img">

            <img src="/public/images/cached (15).jpeg" alt="" />

          </div>


          <div className="cart-text">

            <h2>Ferdy, Project Engineer</h2>

            <p>"I have not regretted this for a moment; challenging work with a pleasant working atmosphere, nice colleagues and there are nice Friday afternoon drinks and staff outings." Read Erik's story.</p>

            <a href="#" className='readmore-btn'>Read more  <FaArrowRight /> </a>

          </div>

        </div>


        <div className="cards">


          <div className="card-img">

            <img src="/public/images/cached (11).jpeg" alt="" />

          </div>


          <div className="cart-text">

            <h2>Nicole, Financial Administrator</h2>

            <p>"I have not regretted this for a moment; challenging work with a pleasant working atmosphere, nice colleagues and there are nice Friday afternoon drinks and staff outings." Read Erik's story.</p>

            <a href="#" className='readmore-btn'>Read more  <FaArrowRight /> </a>

          </div>

        </div>


        <div className="cards">


          <div className="card-img">

            <img src="/public/images/cached (14).jpeg" alt="" />

          </div>


          <div className="cart-text">

            <h2>Gerwin, Manager of International</h2>

            <p>"I have not regretted this for a moment; challenging work with a pleasant working atmosphere, nice colleagues and there are nice Friday afternoon drinks and staff outings." Read Erik's story.</p>

            <a href="#" className='readmore-btn'>Read more  <FaArrowRight /> </a>

          </div>

        </div>


        <div className="cards">


          <div className="card-img">

            <img src="/public/images/cached (10).jpeg" alt="" />

          </div>


          <div className="cart-text">

            <h2>Rene, Project Engineer</h2>

            <p>"I have not regretted this for a moment; challenging work with a pleasant working atmosphere, nice colleagues and there are nice Friday afternoon drinks and staff outings." Read Erik's story.</p>

            <a href="#" className='readmore-btn'>Read more  <FaArrowRight /> </a>

          </div>

        </div>


        <div className="cards">


          <div className="card-img">

            <img src="/public/images/cached (17).jpeg" alt="" />

          </div>


          <div className="cart-text">

            <h2> Managing Director Operations</h2>

            <p>"I have not regretted this for a moment; challenging work with a pleasant working atmosphere, nice colleagues and there are nice Friday afternoon drinks and staff outings." Read Erik's story.</p>

            <a href="#" className='readmore-btn'>Read more  <FaArrowRight /> </a>

          </div>

        </div>


        <div className="cards">


          <div className="card-img">

            <img src="/public/images/cached (13).jpeg" alt="" />

          </div>


          <div className="cart-text">

            <h2>Lysanne, Tech Team Coordinator</h2>

            <p>"I have not regretted this for a moment; challenging work with a pleasant working atmosphere, nice colleagues and there are nice Friday afternoon drinks and staff outings." Read Erik's story.</p>

            <a href="#" className='readmore-btn'>Read more  <FaArrowRight /> </a>

          </div>

        </div>


        <div className="cards">


          <div className="card-img">

            <img src="/public/images/cached (12).jpeg" alt="" />

          </div>


          <div className="cart-text">

            <h2>Teamlead Assembly & Logistics</h2>

            <p>"I have not regretted this for a moment; challenging work with a pleasant working atmosphere, nice colleagues and there are nice Friday afternoon drinks and staff outings." Read Erik's story.</p>

            <a href="#" className='readmore-btn'>Read more  <FaArrowRight /> </a>

          </div>

        </div>


      </div>

      <Footer/>

    </>
  )
}

export default Working