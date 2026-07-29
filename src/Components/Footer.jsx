import React from 'react'
import './Footer.css'
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
    return (
        <>
            <div className='footer'>
                <div className='footer-menu'>
                    <h5>IP Parking Head Quarters</h5>
                    <ul>
                        <li>Industrieweg 19</li>
                        <li>5753 PB Deurne</li>
                        <li>The Netherlands</li>
                        <li className='footer-m'>Phone: +31 492 521 133</li>
                    </ul>
                </div>
                <div className='footer-menu'>
                    <h5>IP Parking North America</h5>
                    <ul>
                        <li>21620 Ridgetop Circle</li>
                        <li>Suite 170</li>
                        <li>Sterling, Virginia, 20166</li>
                        <li>USA</li>
                        <li className='footer-m'>Phone: +1 646 517 5433</li>
                    </ul>
                </div>
                <div className='footer-menu'>
                    <h5>Other offices</h5>
                    <ul>
                        <li>IP Parking NL | The Netherlands</li>
                        <li>IP Parking R&D | The Netherlands</li>
                        <li>IP Parking BE | Belgium</li>
                        <li className='footer-m'>All offices</li>
                    </ul>
                </div>
                <div className='footer-menu'>
                    <h5>Additional</h5>
                    <ul>
                        <li>BIC/SWIFT: INGBNL2A</li>
                        <li>Chamber of Commerce number:</li>
                        <li>171 80 180</li>
                        <li>VAT number: NL815432811B01</li>
                        <li className='footer-m'>info@ipparking.nl</li>
                    </ul>
                </div>

            </div>
            <div className="social-footer">
                <div className='copyright'>
                    <div>Copyright © 2026 IPParking.</div>
                    <div>Terms and conditions Privacy</div>
                </div>

                <div className='social-icon'>
                    <div><FaInstagram /></div>
                    <div> <FaFacebook /></div>
                    <div> <CiLinkedin /></div>
                    <div><FaYoutube /></div>

                </div>

            </div>
        </>
    )
}

export default Footer