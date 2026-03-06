import { useEffect, useRef } from "react";
import '../App.css';

const RickRoll = () => {
    const iframeRef = useRef(null);
    
    useEffect(() => {
        if (iframeRef.current) {
            iframeRef.current.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
        }            
    }, []);
    return (
        <div className="rickroll">
            <h1>HAHA SIKE LOLLL</h1>

            <iframe
                ref={iframeRef}
                width="560"
                height="315"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Rick Roll"
                allow="autoplay">
            </iframe>
        </div>
    );
};
export default RickRoll;