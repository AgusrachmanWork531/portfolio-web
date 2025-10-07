
import React from 'react';
import ChatListItem from './ChatListItem';
import './ChatList.css';

const ChatList = ({ chats }) => {
  return (
    <div className="chat-list">
      {chats.map(chat => (
        <ChatListItem key={chat.id} chat={chat} />
      ))}
    </div>
  );
};

export default ChatList;
