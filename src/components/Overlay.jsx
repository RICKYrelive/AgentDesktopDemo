import React from 'react';
import DecryptedText from './DecryptedText';
import ChatBox from './ChatBox';
import './Overlay.css';

const Overlay = ({ animationStage, animationComplete, themeProgress, selectedAgent, dispersionProgress }) => {
    // Current status and instructions based on animationStage
    let statusText = 'The Construct';
    let instructionsText = 'Scroll to explore · Click a desktop to activate';

    if (animationStage >= 2) {
        if (animationComplete) {
            statusText = 'The Matrix';
            instructionsText = ''; // Hide instructions when complete
        } else {
            statusText = 'The Construct';
            instructionsText = 'Forming Grid...';
        }
    }

    const isLightTheme = themeProgress > 0.5;
    const showScrollIndicator = animationStage === 0 && dispersionProgress < 0.05;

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

            {/* Scroll indicator arrow - only show when sphere is intact */}
            {showScrollIndicator && (
                <div className="scroll-indicator">
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </div>
            )}

            <ChatBox agentName={selectedAgent} isVisible={animationComplete} />
        </div>
    );
};

export default Overlay;
