import React from "react";
import ClueInput from "./ClueInput";
import '../App.css';

const CluePageFour = () => {
    const clue = "Clue 4: a dozen a box,people are allergic but they can't seem to stay away from me. What am I?";
    const correctAnswer = "1111111";
    return (
        <div className="clue-page">
            <h1>Clue 4</h1>
            <p className="clue-text">{clue}</p>
            <ClueInput correctCode={correctAnswer} nextClue="/clue5" />
        </div>
    )
}

export default CluePageFour;