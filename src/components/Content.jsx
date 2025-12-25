import React from "react";
import '../styles/content.css';
function Content() {
  return (
    <div className="content">
      <div className="section">
        <h1>About</h1>
        <p>
          I am a fullstack developer with a particular interest in making things
          simple and automating daily tasks. I try to keep up with security and
          best practices, and am always looking for new things to learn.
        </p>
      </div>
      <div className="section">
        <h1>Interests</h1>
        <p>
          Food expert. Music scholar. Reader. Internet fanatic. Bacon buff.
          Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.
        </p>
      </div>
    </div>
  );
}

export default Content;
