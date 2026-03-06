import React from "react";
import { useNavigate } from "react-router-dom";
import '../App.css';

const LastClue = () => {
  const navigate = useNavigate();
  const endHunt = () => {
    navigate("/endPage");
  }
  return (
    <div className="lastClue-page">
      <h1>So where's your gift?</h1>
      <p>Check for the most useless appliance in the pantry</p>
      <button onClick={endHunt}>Collect your gift</button>
    </div>
  );
};

export default LastClue;