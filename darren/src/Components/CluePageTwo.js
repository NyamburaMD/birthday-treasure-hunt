import React from "react";
import ClueInput from "./ClueInput";
import '../App.css';

const CluePageTwo = () => {
    const clue = (
        <a 
        href="https://www.youtube.com/watch?v=HpphFd_mzXE&list=RDHpphFd_mzXE&start_radio=1" 
        target="_blank" 
        rel="noopener noreferrer">
            Listen closely
        </a>
    )
    const correctAnswer = "3459012";
    return (
        <div className="clue-page">
            <h1>Clue 2</h1>
            <p className="clue-text">{clue}</p>
            <ClueInput correctCode={correctAnswer} nextClue="/clue3" />
        </div>
    );
    
};

export default CluePageTwo;