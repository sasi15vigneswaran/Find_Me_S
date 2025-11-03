import React from "react";
import "./Portfolio2.css";
import worker1 from "../Images/servicer1.jpg";
import worker2 from "../Images/Servicer2.jpg";
import worker3 from "../Images/Servicer3.jpg";
import worker4 from "../Images/Servicer4.jpg";
import worker5 from "../Images/Servicer5.jpg";
import worker6 from "../Images/Servicer6.jpg";

const works = [
  {
    id: 1,
    title: "Hours Cleaning",
    category: "Cleaning Services",
    image: worker1,
  },
  {
    id: 2,
    title: "Office Cleaning",
    category: "Cleaning Services",
    image: worker2,
  },
  {
    id: 3,
    title: "Home Cleaning",
    category: "Cleaning Services",
    image: worker3,
  },
  {
    id: 4,
    title: "Window Cleaning",
    category: "Cleaning Services",
    image: worker4,
  },
  {
    id: 5,
    title: "Kitchen Cleaning",
    category: "Cleaning Services",
    image: worker5,
  },
  {
    id: 6,
    title: "Freeze Cleaning",
    category: "Cleaning Services",
    image: worker6,
  },
];

const Portfolio2 = () => {
  return (
    <div className="portfolio-section">
      <div className="portfolio-grid">
        {works.map((work) => (
          <div key={work.id} className="portfolio-card">
            <img src={work.image} alt={work.title} className="portfolio-image" />
            <div className="overlay">
              <div className="overlay-content">
                <div className="icon">+</div>
                <h3>{work.title}</h3>
                <p>{work.category}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="learn-more-text">
        Want to learn more about Our Latest Work?{" "}
        <a href="#">Click here</a>
      </p>
    </div>
  );
};

export default Portfolio2;
