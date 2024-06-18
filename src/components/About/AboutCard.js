import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Vijay Shankar</span>
            from <span className="purple"> Chennai, India.</span>
            <br />
            I am an Engineer with Web development in MERN stack Web development.
            <br />
            I possess a strong background in web development. 
            I have honed my skills in front-end and back-end development, 
            proficient in languages such as HTML, CSS, JavaScript, React and Node.JS. 
            My ability to integrate mechanical design projects with custom web applications 
            has enabled me to streamline workflows, improve data management, and enhance user interfaces for engineering tools.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> 3D Modelling
            </li>

            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>
                        <p style={{ color: "rgb(155 126 172)" }}>
            "Failure will never overtake me if my definition to succeed is strong enough"{" "}
          </p>
          <footer className="blockquote-footer">A.P.J Abdul kalam
</footer>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Disrupt the industry with product and development knowledge"{" "}
          </p>
          <footer className="blockquote-footer">Vijay Shankar</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
