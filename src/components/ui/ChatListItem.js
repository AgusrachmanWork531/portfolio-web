
import React, { useContext } from 'react';
import { ChatContext } from '../../context/ChatProvider';
import Avatar from './Avatar';
import './ChatListItem.css';

const ChatListItem = ({ chat }) => {
  const { activeChat, setActiveChat } = useContext(ChatContext);
  const isActive = activeChat?.id === chat.id;

  return (
    <div className={`chat-list-item ${isActive ? 'active' : ''}`} onClick={() => setActiveChat(chat)}>
      <Avatar src={chat.avatar} />
      <div className="chat-list-item-content">
        <div className="chat-list-item-header">
          <span className="chat-list-item-name">{chat.name}</span>
          <span className="chat-list-item-timestamp">{chat.timestamp}</span>
        </div>
        <p className="chat-list-item-message">{chat.lastMessage}</p>
      </div>
    </div>
  );
};

export default ChatListItem;
