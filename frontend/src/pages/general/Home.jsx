import React, { useEffect, useState, useRef } from "react";
import "../../styles/home.css";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const videoRefs = useRef({});
  const navigate = useNavigate();

  useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (!(video instanceof HTMLVideoElement)) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          if (video.paused) {
            video.play().catch((err) => {
              if (err.name !== "AbortError") {
                console.error("Autoplay failed:", err);
              }
            });
          }
        } else {
          if (!video.paused) {
            video.pause();
          }
        }
      });
    },
    { threshold: 0.5 }
  );

  Object.values(videoRefs.current).forEach((video) => {
    if (video instanceof HTMLVideoElement) {
      observer.observe(video);
    }
  });

  return () => observer.disconnect();
}, [videos]);

  useEffect(() => {
  axios
    .get("http://localhost:3000/api/food", { withCredentials: true })
    .then((response) => {
      setVideos(response.data.foodItems);
      navigate("/home");
    })
    .catch((error) => {
      console.error("Error fetching food items:", error);
    });
}, []); // run only once

  return (
    <main className="reels-feed">
      {videos.map((item, index) => (
        <section key={item._id} className="reel-item">
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            data-index={index}
            className="reel-video"
            src={item.video}
            loop
            autoPlay
            muted
            preload="metadata"
            playsInline
          />

          <div className="reel-overlay">
            <div className="store-info">
              <div className="store-left">
                <div
                  className="store-avatar"
                  style={{ backgroundImage: `url(${item.profile})` }}
                />
                <div>
                  <h2>{item.name}</h2>
                  <p>{item.handle}</p>
                </div>
              </div>
              <Link
                to={`/food-partner/${item.foodPartner}`}
                className="visit-btn"
              >
                Visit Store
              </Link>
            </div>

            <p className="reel-description">{item.description}</p>

            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
};

export default Home;