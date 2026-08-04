import React from 'react'
import './CSS/Software.css';
import Header from './Components/Header'
import Footer from './Components/Footer'
import { FaArrowRightLong } from "react-icons/fa6";

const Solutions = () => {
    return (
        <>
            <Header />

            <img src="/public/images/Software-home.jpeg" alt="" className='Solutions-home-img' />

            <div className="Solutions-text">

                <div>Software</div>

            </div>

            <div className="Solution-hero">

                <div className="solution-left-menu">

                    <div className="solution-left-div">Parking Management <br /> System - ParkBase</div>

                    <div className="solution-left-div">Corporate parking <br /> - FirmBase</div>

                    <div className="solution-left-div">IPS IP Payment System</div>

                    <div className="solution-left-div">Park-Spot Reservations</div>

                    <div className="solution-left-div">Park-Spot Subscribe</div>

                    <div className="solution-left-div">ControlBase</div>

                    <div className="solution-left-div">ParkBase Validation App</div>

                    <div className="solution-left-div">API</div>

                </div>

                <div className="solution-cards">

                    <div className="solution-right-cards">

                        <div className="solution-card">

                            <img src="/public/images/cached(41).png" alt="" className='solution-card-img' />

                            <div className="solution-card-text">

                                <div>Off-street <br /> parking</div>

                                <div><FaArrowRightLong /></div>

                            </div>

                        </div>

                    </div>

                    <div className="solution-right-cards">

                        <div className="solution-card">

                            <img src="/public/images/cached.png" alt="" className='solution-card-img' />

                            <div className="solution-card-text">

                                <div>Booking</div>

                                <div><FaArrowRightLong /></div>

                            </div>

                        </div>

                    </div>
                    <div className="solution-right-cards">

                        <div className="solution-card">

                            <img src="/public/images/cached (1).png" alt="" className='solution-card-img' />

                            <div className="solution-card-text">

                                <div>Subscription Management</div>

                                <div><FaArrowRightLong /></div>

                            </div>

                        </div>

                    </div>
                    <div className="solution-right-cards">

                        <div className="solution-card">

                            <img src="/public/images/cached (2).png" alt="" className='solution-card-img' />

                            <div className="solution-card-text">

                                <div>Ticketless <br /> parking for any <br /> type of location</div>

                                <div><FaArrowRightLong /></div>

                            </div>

                        </div>

                    </div>
                    <div className="solution-right-cards">

                        <div className="solution-card">

                            <img src="/public/IMAGES/cached (5).png" alt="" className='solution-card-img' />

                            <div className="solution-card-text">

                                <div>License plate <br /> recognition</div>

                                <div><FaArrowRightLong /></div>

                            </div>

                        </div>

                    </div>
                    <div className="solution-right-cards">

                        <div className="solution-card">

                            <img src="/public/images/cached (1).png" alt="" className='solution-card-img' />

                            <div className="solution-card-text">

                                <div>Connecting <br /> mobile parking <br /> providers</div>

                                <div><FaArrowRightLong /></div>

                            </div>

                        </div>

                    </div>
                    <div className="solution-right-cards">

                        <div className="solution-card">

                            <img src="/public/images/cached (7).png" alt="" className='solution-card-img' />

                            <div className="solution-card-text">

                                <div>Corporate <br /> parking with <br /> FirmBase</div>

                                <div><FaArrowRightLong /></div>

                            </div>

                        </div>

                    </div>
                    <div className="solution-right-cards">

                        <div className="solution-card">

                            <img src="/public/images/cached (8).png" alt="" className='solution-card-img' />

                            <div className="solution-card-text">

                                <div>Community <br /> Parking</div>

                                <div><FaArrowRightLong /></div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    )
}

export default Solutions