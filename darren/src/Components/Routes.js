import React from "react";
import {Routes, Route} from "react-router-dom";
import CoverPage from "./CoverPage";
import CluePageOne from "./CluePageOne";
import CluePageTwo from "./CluePageTwo";
import CluePageThree from "./CluePageThree";
import CluePageFour from "./CluePageFour";
import CluePageFive from "./CluePageFive";
import CluePageSix from "./CluePageSix";
import LastClue from "./LastClue";
import Error from "./ErrorPage";
import RickRoll from "./RickRoll";
import EndPage from "./EndPage";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<CoverPage />} />
            <Route path="/clue1" element={<CluePageOne />} />
            <Route path="/clue2" element={<CluePageTwo />} />
            <Route path="/clue3" element={<CluePageThree />} />
            <Route path="/clue4" element={<CluePageFour />} />
            <Route path="/clue5" element={<CluePageFive />} />
            <Route path="/clue6" element={<CluePageSix />} />
            <Route path="/lastClue" element={<LastClue />} />
            <Route path="/rickroll" element={<RickRoll />} />
            <Route path="/wrong" element={<Error />} />
            <Route path="/endPage" element={<EndPage />} />
        </Routes>
    );
};

export default AppRoutes;