import { FiFacebook, FiInstagram, FiTwitter, FiLinkedin, } from "react-icons/fi";
import { useState, useEffect } from "react";
import './FooterComp.css';

export default function Footer() {
    return (
        <footer className="FooterCore">
            <div className="Footer-Top">
                <div className="Footer-Col1">
                    <h1 className="Footer-Logo">Tech-Shop</h1>
                    <p>Subscribe to our Email alerts to get new product info and irresistable offers!!!</p>
                    <div className="Footer-DetCred">
                        <input className="Footer-Email" type="Email" placeholder="Enter your Email" />
                        <button className="Footer-Submit-Btn" type="Submit-Btn">Subscribe</button>
                    </div>
                </div>

                <div className="Footer-Col2">
                    <h2>Help</h2>
                    <a href="/">FAQs</a>
                    <a href="/">Track Order</a>
                    <a href="/">Cancel Order</a>
                    <a href="/">Return Order</a>
                    <a href="/">Warranty Info</a>
                </div>
                <div className="Footer-Col3">
                    <h3>Policies</h3>
                    <a href="/">Return Policy</a>
                    <a href="/">Security</a>
                    <a href="/">Sitemap</a>
                    <a href="/">Privacy Policy</a>
                    <a href="/">Terms & Conditions</a>
                </div>
                <div className="Footer-Col4">
                    <h4>Company</h4>
                    <a href="/">About Us</a>
                    <a href="/">Contact Us</a>
                    <a href="/">Service Centers</a>
                    <a href="/">Careers</a>
                    <a href="/">Affiliates</a>
                </div>
            </div>
            <div className="Footer-Bottom">
                <h5>2025 | All Rights Reserved ©</h5>
                <div className="Footer-Socials">
                    <a href="/"><FiFacebook /></a>
                    <a href="/"><FiInstagram /></a>
                    <a href="/"><FiTwitter /></a>
                    <a href="/"><FiLinkedin /></a>
                </div>
            </div>
        </footer>
    );
}
