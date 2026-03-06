import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ClueInput = ({ correctCode, nextClue, bumClue }) => {
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (code === correctCode) {
      navigate(`/clue/${nextClue}`);
    } 
    else if (code === bumClue) {
      navigate("/rickroll");
    } 
    else {
      navigate("/wrong");
    }
  };

  return (
    <div className="clue-input">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter the code..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ClueInput;