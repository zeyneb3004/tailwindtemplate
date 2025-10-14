import "./Footer.css";
import React from "react";
import facebook from "../../image/facebook.svg";
import linkedin from "../../image/linkedin.svg";
import instagram from "../../image/instagram.svg";
import twitter from "../../image/twitter.svg";
const Footer = () => {
  return (
    <footer>
      <div className="flex justify-around">
        <div>
          <ul className="">
            <li className="font-bold">Company</li>
            <li className="mt-4">
              <a href="#">About us</a>
            </li>
            <li className="mt-4">
              <a href="#">Blog</a>
            </li>
            <li className="mt-4">
              <a href="#">Services</a>
            </li>
            <li className="mt-4">
              <a href="#">FAQs</a>
            </li>
            <li className="mt-4">
              <a href="#">Terms</a>
            </li>
            <li className="mt-4">
              <a href="#">Contact Us</a>
            </li>
          </ul>
        </div>
        <div>
          <ul className="">
            <li className="font-bold"> Quick Links</li>
            <li className="mt-4">
              <a href="#">About us</a>
            </li>
            <li className="mt-4">
              <a href="#">Blog</a>
            </li>
            <li className="mt-4">
              <a href="#">Services</a>
            </li>
            <li className="mt-4">
              <a href="#">FAQs</a>
            </li>
            <li className="mt-4">
              <a href="#">Terms</a>
            </li>
            <li className="mt-4">
              <a href="#">Contact Us</a>
            </li>
          </ul>
        </div>
        <div>
          <ul className="">
            <li className="font-bold">Our Brands</li>
            <li className="mt-4">
              <a href="#">About us</a>
            </li>
            <li className="mt-4">
              <a href="#">Blog</a>
            </li>
            <li className="mt-4">
              <a href="#">Services</a>
            </li>
            <li className="mt-4">
              <a href="#">FAQs</a>
            </li>
            <li className="mt-4">
              <a href="#">Terms</a>
            </li>
            <li className="mt-4">
              <a href="#">Contact Us</a>
            </li>
          </ul>
        </div>
        <div>
          <ul className="">
            <li className="font-bold">Vehicle Types</li>
            <li className="mt-4">
              <a href="#">About us</a>
            </li>
            <li className="mt-4">
              <a href="#">Blog</a>
            </li>
            <li className="mt-4">
              <a href="#">Services</a>
            </li>
            <li className="mt-4">
              <a href="#">FAQs</a>
            </li>
            <li className="mt-4">
              <a href="#">Terms</a>
            </li>
            <li className="mt-4">
              <a href="#">Contact Us</a>
            </li>
          </ul>
        </div>
        <div>
          <ul className="">
            <li className="font-bold">Sale Hours</li>
            <li className="mt-4">
              <a href="#">Monday-Friday</a>
            </li>
            <li className="mt-4">
              <a href="#">Saturday</a>
            </li>
            <div className="mt-4">
              <span className="font-bold capitalize">connect with us</span>
              <ul className="flex gap-4 mt-4">
                <li>
                  <a href="#">
                    <img src={facebook} alt="" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <img src={twitter} alt="" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <img src={instagram} alt="" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <img src={linkedin} alt="" />
                  </a>
                </li>
              </ul>
            </div>
          </ul>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
