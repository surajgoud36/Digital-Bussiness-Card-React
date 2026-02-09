import "../styles/info.css";
import pic from "../assets/propic.jpg";
import email from "../assets/Mail.svg";
import linkedin from "../assets/linkedin.svg";
import Footer from "./Footer";
import Content from "./Content";
function Info() {
  return (
    <div className="card-container">
      <div className="image-container">
        <img src={pic} alt="profile picture" />
      </div>
      <div className="details-container">
        <h1>Suraj Goud R</h1>
        <span className="title">FullStack Devloper</span>
        <a href="#" className="link">
          suraj36.website
        </a>
        <div className="buttons-container">
          <button className="b email" onClick={()=> window.location.href = "mailto:rachamallasurajgoud@gmail.com"}>
            <img src={email} alt="e-icon" />
            Email
          </button>
          <button className="b linkedin" onClick={()=>window.open("https://www.linkedin.com/in/surajgoud36/", "_blank", "noopener,noreferrer")}>
            <img src={linkedin} alt="l-icon" />
            LinkedIn
          </button>
        </div>
        <Content />
      </div>
      <Footer /> 
    </div>
  );
}
export default Info;
