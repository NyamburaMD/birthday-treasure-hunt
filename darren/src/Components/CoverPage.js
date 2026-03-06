import React from "react";
import { useNavigate } from "react-router-dom";
import '../App.css';

const CoverPage = () => {
  const navigate = useNavigate();
  const startHunt = () => {
    navigate("/clue1");
  }
  return (
    <div className="cover-page">
      <h1>Darren's Treasure Hunt</h1>
      <p>Get ready for psychological hell!</p>
      <button onClick={startHunt}>Start Hunting</button>
    </div>
  );
};

export default CoverPage;