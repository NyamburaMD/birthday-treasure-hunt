import React from "react";
import ClueInput from "./ClueInput";
import '../App.css';

const CluePageSix = () => {
    const clue = "Clue 6: I discovered radioactivity, polonium and radium and was the first person to win two nobel prizes...who am I?";
    const correctAnswer = "2468145";
    return (
        <div className="clue-page">
            <h1>Clue 6</h1>
            <p>{clue}</p>
            <ClueInput correctCode={correctAnswer} nextClue={"/lastClue"} />
        </div>
    )
}

export default CluePageSix;