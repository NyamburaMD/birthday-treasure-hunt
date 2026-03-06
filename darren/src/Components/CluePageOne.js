import React from "react";
import ClueInput from "./ClueInput";
import '../App.css';

const CluePageOne = () => {
    const clue = "Clue 1: I was a hit in the 40's now I just suck when it's hot as an iron";
    const correctAnswer = "0129005";
    return (
        <div className="clue-page">
            <h1>Clue 1</h1>
            <p className="clue-text">{clue}</p>
            <ClueInput correctCode={correctAnswer} nextClue="/clue2" />
        </div>
    );
};

export default CluePageOne;