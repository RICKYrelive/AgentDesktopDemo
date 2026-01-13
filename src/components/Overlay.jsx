import React from 'react';
import DecryptedText from './DecryptedText';
import './Overlay.css';

const Overlay = ({ animationStage, animationComplete, themeProgress }) => {
    // Current status and instructions based on animationStage
    let statusText = 'The Construct';
    let instructionsText = 'Click the Earth or press <kbd>SPACE</kbd> to explore';

    if (animationStage === 1) {
        statusText = 'The Release';
        instructionsText = 'Press <kbd>SPACE</kbd> or Click to continue';
    } else if (animationStage >= 2) {
        if (animationComplete) {
            statusText = 'The Matrix';
            instructionsText = 'Animation Complete';
        } else {
            statusText = 'The Construct';
            instructionsText = 'Forming Grid...';
        }
    }

    const isLightTheme = themeProgress > 0.5;

    return (
        <div className="overlay-container">
            <div id="title-wrapper" className={isLightTheme ? 'light-theme' : ''}>
                <DecryptedText
                    text="Agent Desktop"
                    speed={50}
                    maxIterations={30}
                    sequential={true}
                    revealDirection="center"
                    animateOn="view"
                    className="title-text"
                    parentClassName="title-parent"
                    encryptedClassName="title-encrypted"
                />
            </div>

            <div id="status" className={isLightTheme ? 'status-light' : ''}>
                {statusText}
            </div>

            <div id="instructions" className={isLightTheme ? 'instructions-light' : ''}>
                <span dangerouslySetInnerHTML={{ __html: instructionsText }} />
            </div>
        </div>
    );
};

export default Overlay;
