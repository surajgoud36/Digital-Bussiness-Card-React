import React from "react";
import "../styles/footer.css";
import instagram from "../assets/instagram.svg";
import github from "../assets/github.svg";
import twitter from "../assets/twitter.svg";
import facebook from "../assets/facebook.svg";
function Footer() {
  return (
    <div className="footer">
      <a href="">
        <img src={twitter} alt="t" />
      </a>
      <a href="">
        <img src={facebook} alt="t" />
      </a>
      <a href="">
        <img src={instagram} alt="t" />
      </a>
      <a href="">
        <img src={github} alt="t" />
      </a>
    </div>
  );
}

export default Footer;
