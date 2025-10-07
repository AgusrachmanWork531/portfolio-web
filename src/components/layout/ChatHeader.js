
import React, { useContext } from 'react';
import { ChatContext } from '../../context/ChatProvider';
import Avatar from '../ui/Avatar';
import './ChatHeader.css';

const ChatHeader = () => {
  const { activeChat, readyState } = useContext(ChatContext);

  const getStatus = () => {
    switch (readyState) {
      case WebSocket.CONNECTING:
        return 'Connecting...';
      case WebSocket.OPEN:
        return 'Online';
      case WebSocket.CLOSING:
        return 'Disconnecting...';
      case WebSocket.CLOSED:
        return 'Offline';
      default:
        return 'Offline';
    }
  };

  if (!activeChat) return <div className="chat-header" />;

  return (
    <header className="chat-header">
      <Avatar />
      <div className="chat-header-info">
        <span className="chat-header-name">{activeChat.name}</span>
        <span className="chat-header-status">{getStatus()}</span>
      </div>
      <div className="chat-header-actions">
        {/* Icons would go here */}
      </div>
    </header>
  );
};

export default ChatHeader;
