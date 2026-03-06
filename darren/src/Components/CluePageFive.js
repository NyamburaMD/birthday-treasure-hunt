import React from "react";
import ClueInput from "./ClueInput";
import '../App.css';

const CluePageFive = () => {
    const clue = "Clue 5: my chords are broken and my keys are stuck fast";
    const correctAnswer = "6319944";
    const bumClue = "2098732";
    return (
        <div className="clue-page">
            <h1>Clue 5</h1>
            <p className="clue-text">{clue}</p>
            <ClueInput correctCode={correctAnswer} nextClue="/clue6" bumClue={bumClue} />
        </div>
    )
}

export default CluePageFive;