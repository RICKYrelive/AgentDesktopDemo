import React, { useState } from 'react';

const ChatBox = ({ agentName, isVisible }) => {
    const [message, setMessage] = useState('');
    const [isBreathing, setIsBreathing] = useState(false);

    if (!isVisible) return null;

    const handleSend = () => {
        if (!message.trim()) return;

        // Trigger breathing effect
        setIsBreathing(true);
        setMessage(''); // Clear input

        // Stop effect after 4 seconds
        setTimeout(() => {
            setIsBreathing(false);
        }, 4000);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className={`chatbox-outer ${isBreathing ? 'breathing' : ''}`}>
            <div className="chatbox-header">
                {agentName || 'Agent Desktop'}
            </div>
            <div className="chatbox-content">
                <button className="chatbox-attach" title="Attach file">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
                    </svg>
                </button>
                <div className="chatbox-input">
                    <input
                        type="text"
                        placeholder="Type a message..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                </div>
                <button className="chatbox-send" onClick={handleSend}>
                    <span>Send</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                </button>
            </div>
            {/* Breathing light indicator at the bottom */}
            <div className={`breathing-light ${isBreathing ? 'active' : ''}`} />
        </div>
    );
};

export default ChatBox;
