import React from "react";
import ClueInput from "./ClueInput";
import '../App.css';

const CluePageThree = () => {
    const clue = "Clue 3: Even a broken clock is right twice a day...but what happens when the arms are still moving but the time is wrong?";
    const correctAnswer = "8710222";
    const bumClue = "6254091";

    return (
        <div className="clue-page">
            <h1>Clue 3</h1>
            <p className="clue-text">{clue}</p>
            <ClueInput correctCode={correctAnswer} nextClue="/clue4" bumClue={bumClue} />
        </div>
    )
}

export default CluePageThree;