
import React from 'react';
import './ChatMessage.css';

const ChatMessage = ({ message }) => {
  const { text, sender, timestamp } = message;
  const isMine = sender === 'me';

  return (
    <div className={`chat-message-wrapper ${isMine ? 'sent' : 'received'}`}>
      <div className={`chat-message ${isMine ? 'sent' : 'received'}`}>
        <div className="chat-message-text">{text}</div>
        <div className="chat-message-timestamp">{timestamp}</div>
      </div>
    </div>
  );
};

export default ChatMessage;
